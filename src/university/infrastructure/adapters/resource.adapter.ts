import { Resource, type ResourceType } from "../../domain/entities/resource.entity";
import type { ResourceResponse } from "../interfaces/resource-response.interface";

export class ResourceAdapter {
  static toDomain(resp: ResourceResponse): Resource {
    return new Resource(
      resp.id,
      resp.enrollmentId,
      resp.name,
      resp.type as ResourceType,
      resp.url,
      resp.isRead,
      resp.subjectName,
      resp.description || null
    );
  }
}