import { describe, expect, it } from "vitest";
import {
  DEFAULT_BILL_THUMBNAIL_URL,
  isUploadedThumbnailUrl,
} from "./default-thumbnail";

describe("isUploadedThumbnailUrl", () => {
  it("Supabase Storage の bill-thumbnails の URL なら true", () => {
    expect(
      isUploadedThumbnailUrl(
        "https://example.supabase.co/storage/v1/object/public/bill-thumbnails/new_1700000000000.png"
      )
    ).toBe(true);
  });

  it("共通画像（ストレージの外の画像）なら false", () => {
    expect(isUploadedThumbnailUrl(DEFAULT_BILL_THUMBNAIL_URL)).toBe(false);
  });
});
