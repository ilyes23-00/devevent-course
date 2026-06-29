import { Schema, model, models, type HydratedDocument, type Model } from "mongoose";

export type EventMode = "online" | "offline" | "hybrid";

export interface EventInput {
  title: string;
  slug?: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: EventMode;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
}

export interface EventDocument extends EventInput {
  createdAt: Date;
  updatedAt: Date;
}

type EventModel = Model<EventDocument>;

const trimAndValidate = (value: string, field: string): string => {
  const normalized = value.trim();
  if (!normalized) {
    throw new Error(`${field} is required.`);
  }
  return normalized;
};

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const normalizeIsoDate = (value: string): string => {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error("date must be a valid date.");
  }
  return parsed.toISOString();
};

const normalizeTime = (value: string): string => {
  const trimmed = value.trim();
  const match = trimmed.match(/^(\d{1,2}):(\d{2})(?:\s*([AaPp][Mm]))?$/);

  if (!match) {
    throw new Error("time must be in HH:mm or HH:mm AM/PM format.");
  }

  let hours = Number(match[1]);
  const minutes = match[2];
  const period = match[3]?.toUpperCase();

  if (period) {
    if (hours < 1 || hours > 12) {
      throw new Error("time must be a valid 12-hour time.");
    }
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;
  }

  if (hours < 0 || hours > 23) {
    throw new Error("time must be a valid 24-hour time.");
  }

  return `${String(hours).padStart(2, "0")}:${minutes}`;
};

const eventSchema = new Schema<EventDocument, EventModel>(
  {
    title: {
      type: String,
      required: [true, "title is required."],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      index: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, "description is required."],
      trim: true,
    },
    overview: {
      type: String,
      required: [true, "overview is required."],
      trim: true,
    },
    image: {
      type: String,
      required: [true, "image is required."],
      trim: true,
    },
    venue: {
      type: String,
      required: [true, "venue is required."],
      trim: true,
    },
    location: {
      type: String,
      required: [true, "location is required."],
      trim: true,
    },
    date: {
      type: String,
      required: [true, "date is required."],
      trim: true,
    },
    time: {
      type: String,
      required: [true, "time is required."],
      trim: true,
    },
    mode: {
      type: String,
      required: [true, "mode is required."],
      enum: ["online", "offline", "hybrid"],
      trim: true,
    },
    audience: {
      type: String,
      required: [true, "audience is required."],
      trim: true,
    },
    agenda: {
      type: [String],
      required: [true, "agenda is required."],
      validate: {
        validator: (items: string[]) => items.length > 0,
        message: "agenda must contain at least one item.",
      },
    },
    organizer: {
      type: String,
      required: [true, "organizer is required."],
      trim: true,
    },
    tags: {
      type: [String],
      required: [true, "tags are required."],
      validate: {
        validator: (items: string[]) => items.length > 0,
        message: "tags must contain at least one item.",
      },
    },
  },
  {
    timestamps: true,
  }
);

eventSchema.pre("save", function preSave(next) {
  try {
    this.title = trimAndValidate(this.title, "title");
    this.description = trimAndValidate(this.description, "description");
    this.overview = trimAndValidate(this.overview, "overview");
    this.image = trimAndValidate(this.image, "image");
    this.venue = trimAndValidate(this.venue, "venue");
    this.location = trimAndValidate(this.location, "location");
    this.audience = trimAndValidate(this.audience, "audience");
    this.organizer = trimAndValidate(this.organizer, "organizer");

    this.agenda = this.agenda.map((item) => trimAndValidate(item, "agenda item"));
    this.tags = this.tags.map((item) => trimAndValidate(item, "tag"));
    this.date = normalizeIsoDate(this.date);
    this.time = normalizeTime(this.time);

    if (this.isModified("title")) {
      this.slug = slugify(this.title);
    }

    next();
  } catch (error) {
    next(error as Error);
  }
});

export const Event = models.Event || model<EventDocument, EventModel>("Event", eventSchema);
export type EventHydratedDocument = HydratedDocument<EventDocument>;
