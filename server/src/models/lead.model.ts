import mongoose, {
  Schema
} from "mongoose";

import { ILead } from
"../interfaces/lead.interface";

const leadSchema =
new Schema<ILead>(
  {
    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
    },

    status: {
      type: String,

      enum: [
        "new",
        "contacted",
        "qualified",
        "lost"
      ],

      default: "new"
    },

    source: {
      type: String,

      enum: [
        "website",
        "instagram",
        "referral"
      ],

      required: true
    },

    createdBy: {
      type:
      Schema.Types.ObjectId,

      ref: "User"
    }
  },

  {
    timestamps: true
  }
);

export default
mongoose.model<ILead>(
  "Lead",
  leadSchema
);