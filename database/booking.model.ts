import { Schema, model, models, Types, type HydratedDocument, type Model } from "mongoose";
import { Event } from "./event.model";

export interface BookingInput {
  eventId: Types.ObjectId;
  email: string;
}

export interface BookingDocument extends BookingInput {
  createdAt: Date;
  updatedAt: Date;
}

type BookingModel = Model<BookingDocument>;

const normalizeEmail = (value: string): string => value.trim().toLowerCase();

const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const bookingSchema = new Schema<BookingDocument, BookingModel>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "eventId is required."],
      index: true,
    },
    email: {
      type: String,
      required: [true, "email is required."],
      trim: true,
      lowercase: true,
      validate: {
        validator: isValidEmail,
        message: "email must be a valid email address.",
      },
    },
  },
  {
    timestamps: true,
  }
);

bookingSchema.pre("save", async function preSave(next) {
  try {
    this.email = normalizeEmail(this.email);

    const eventExists = await Event.exists({ _id: this.eventId });
    if (!eventExists) {
      throw new Error("Referenced eventId does not exist.");
    }

    next();
  } catch (error) {
    next(error as Error);
  }
});

export const Booking = models.Booking || model<BookingDocument, BookingModel>("Booking", bookingSchema);
export type BookingHydratedDocument = HydratedDocument<BookingDocument>;
