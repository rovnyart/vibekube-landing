import { XMLParser } from "fast-xml-parser";

export type ReleaseAsset = {
  fileName: string;
  version: string;
  url: string;
  size: number;
  sizeLabel: string;
  lastModified: string | null;
  etag: string | null;
};

const DEFAULT_BUCKET_URL = "https://s3.fuckai.tech/vibekube";
const RELEASE_FILE_PATTERN = /^Vibekube-(\d+\.\d+\.\d+)\.dmg$/;

type S3Object = {
  Key?: string;
  LastModified?: string;
  ETag?: string;
  Size?: string | number;
};

type S3ListResult = {
  ListBucketResult?: {
    Contents?: S3Object | S3Object[];
  };
};

export function getBucketUrl() {
  return (
    process.env.NEXT_PUBLIC_VIBEKUBE_BUCKET_URL ??
    process.env.VIBEKUBE_BUCKET_URL ??
    DEFAULT_BUCKET_URL
  ).replace(/\/+$/, "");
}

export async function getLatestRelease(): Promise<ReleaseAsset | null> {
  const bucketUrl = getBucketUrl();
  const listUrl = `${bucketUrl}?list-type=2`;
  const response = await fetch(listUrl, {
    cache: "no-store",
    headers: {
      accept: "application/xml,text/xml",
    },
  });

  if (!response.ok) {
    throw new Error(`Release bucket returned ${response.status}`);
  }

  const xml = await response.text();
  const parser = new XMLParser({
    ignoreAttributes: false,
    trimValues: true,
  });
  const parsed = parser.parse(xml) as S3ListResult;
  const contents = parsed.ListBucketResult?.Contents;
  const objects = Array.isArray(contents) ? contents : contents ? [contents] : [];

  const releases = objects
    .map((object) => {
      const fileName = object.Key ?? "";
      const match = RELEASE_FILE_PATTERN.exec(fileName);
      if (!match) {
        return null;
      }

      const size = Number(object.Size ?? 0);
      return {
        fileName,
        version: match[1],
        url: `${bucketUrl}/${encodeURIComponent(fileName)}`,
        size,
        sizeLabel: formatBytes(size),
        lastModified: object.LastModified ?? null,
        etag: normalizeEtag(object.ETag),
      } satisfies ReleaseAsset;
    })
    .filter((release): release is ReleaseAsset => release !== null)
    .sort((a, b) => compareSemver(b.version, a.version));

  return releases[0] ?? null;
}

function compareSemver(a: string, b: string) {
  const left = a.split(".").map(Number);
  const right = b.split(".").map(Number);

  for (let index = 0; index < 3; index += 1) {
    const diff = (left[index] ?? 0) - (right[index] ?? 0);
    if (diff !== 0) {
      return diff;
    }
  }

  return 0;
}

function formatBytes(bytes: number) {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "DMG";
  }

  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(value >= 10 || unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function normalizeEtag(etag: string | null | undefined) {
  return etag?.replaceAll("&#34;", "").replaceAll("&quot;", "").replace(/^"+|"+$/g, "") ?? null;
}
