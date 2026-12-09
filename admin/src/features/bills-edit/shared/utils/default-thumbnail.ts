/**
 * 議案を新しく作るときに、サムネイル画像・シェア用OGP画像へ最初から入れておく共通画像（「画像作成中」）。
 * web と admin の両方の public/img に同じファイルを置き、どちらのサイトでも同じパスで表示できるようにしている。
 * 議案ごとの画像ができたら、管理画面で「削除」してアップロードし直す。
 */
export const DEFAULT_BILL_THUMBNAIL_URL = "/img/bill-default-thumbnail.jpg";

/**
 * Supabase Storage（bill-thumbnails）にアップロードした画像の URL かどうか。
 * 共通画像のようにストレージの外にある画像は、削除・差し替えのときにストレージから消してはいけない。
 */
export function isUploadedThumbnailUrl(url: string): boolean {
  return url.includes("/storage/v1/object/public/bill-thumbnails/");
}
