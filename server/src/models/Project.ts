import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  userId: mongoose.Types.ObjectId;
  aspectRatio: string;
  scenes: any[];
  currentSceneId: string;
  thumbnail?: string;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema({
  title: { type: String, required: true, default: 'Untitled Animation' },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  aspectRatio: { type: String, enum: ['16:9', '9:16', '1:1'], default: '16:9' },
  scenes: { type: Array, default: [] },
  currentSceneId: { type: String },
  thumbnail: { type: String },
  updatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IProject>('Project', ProjectSchema);
