/** Only individually reviewed, rights-cleared production copies may use these types. */
export type AssetApproval = { rights: "cleared"; provenanceId: string };
export type ProductionImage = AssetApproval & {
  kind: "image"; src: `/images/${string}` | `/icons/${string}`;
  width: number; height: number; alt: string;
};
export type ProductionVideo = AssetApproval & {
  kind: "video"; src: `/videos/${string}`;
  width: number; height: number; poster: ProductionImage;
  originalId: string; previewOf?: string;
};
export type VideoRequirement = {
  evidenceId: string; sourceRole: string; originalDelivery: "pending";
  originalToPreviewMapping: "pending"; originalBytes: null;
  hosting: "undecided"; originallyRequired: boolean;
};
