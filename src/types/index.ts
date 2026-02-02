/**
 * CanvasPro - Core Data Structures
 */

export type ElementCategory = 'headline' | 'textblock' | 'media' | 'interaction';

export interface BaseEntity {
  uid: string;
  category: ElementCategory;
  posX: number;
  posY: number;
  w?: number;
  h?: number;
  layerIndex?: number; // zIndex
}

export interface HeadlineAttributes extends BaseEntity {
  category: 'headline';
  text: string;
  size?: number; // fontSize
  weight?: 'normal' | 'bold'; // 400 | 700
  color?: string;
}

export interface TextBlockAttributes extends BaseEntity {
  category: 'textblock';
  text: string;
  size?: number;
  color?: string;
  align?: 'left' | 'center' | 'right';
}

export interface InteractionAttributes extends BaseEntity {
  category: 'interaction';
  link?: string;
  label: string; // buttonText
  size?: number;
  padding?: number;
  bg?: string; // backgroundColor
  color?: string; // textColor
  radius?: number; // borderRadius
}

export interface MediaAttributes extends BaseEntity {
  category: 'media';
  src: string; // imageUrl
  alt?: string;
  fit?: 'cover' | 'contain' | 'fill'; // lowercase
  radius?: number;
}

export type CanvasElement =
  | HeadlineAttributes
  | TextBlockAttributes
  | InteractionAttributes
  | MediaAttributes;

export interface ToolDefinition {
  id: ElementCategory;
  name: string;
  iconName: string;
  defaults: Partial<CanvasElement>;
}

export interface CanvasState {
  elements: CanvasElement[];
  activeElementId: string | null;
  stageW: number;
  stageH: number;
}
