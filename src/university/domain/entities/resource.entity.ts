export type ResourceType = 'PDF' | 'VIDEO' | 'LINK';

export class Resource {
  public id: string;
  public enrollmentId: string;
  public name: string;
  public type: ResourceType;
  public url: string | null;
  public isRead: boolean;
  public subjectName?: string;
  public description?: string | null;

  constructor(
    id: string,
    enrollmentId: string,
    name: string,
    type: ResourceType,
    url: string | null = null,
    isRead: boolean = false,
    subjectName?: string,
    description?: string | null,
  ) {
    this.id = id;
    this.enrollmentId = enrollmentId;
    this.name = name;
    this.type = type;
    this.url = url;
    this.isRead = isRead;
    this.subjectName = subjectName;
    this.description = description || null;

    if (!name || name.length < 2) {
      throw new Error('Resource name is too short (at leats 2 characters).');
    }
  }


  get iconName(): string {
    const icons: Record<ResourceType, string> = {
      PDF: 'file-text',
      VIDEO: 'video',
      LINK: 'link-2'
    };
    return icons[this.type];
  }

  get typeLabel(): string {
    const labels: Record<ResourceType, string> = {
      PDF: 'Documento PDF',
      VIDEO: 'Video Tutorial',
      LINK: 'Enlace Externo'
    };
    return labels[this.type];
  }
}

export interface ResourcePaginationMeta {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  limit: number;
}

export interface PaginatedResourcesResult {
  resources: Resource[];
  meta: ResourcePaginationMeta;
}