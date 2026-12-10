import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { ROLES, orgRef } from "./shared";

const MembershipSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    organizationId: orgRef,
    role: { type: String, enum: ROLES, required: true, default: "owner" },
  },
  { timestamps: true },
);
MembershipSchema.index({ userId: 1, organizationId: 1 }, { unique: true });

export const Membership: Model<InferSchemaType<typeof MembershipSchema>> = models.Membership ?? model("Membership", MembershipSchema);
