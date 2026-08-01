import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";
import type { ResourceResponse } from "../infrastructure/interfaces/resource-response.interface";
import { ResourceAdapter } from "../infrastructure/adapters/resource.adapter";

export const getResourceByIdAction = async(id:string) => {
    try {
        const { data } = await organizApi.get<ResourceResponse>(`/university/resource/${id}`);
        
        return ResourceAdapter.toDomain(data);
    } catch (error) {
        console.error("Error al obtener la información del recurso:", error);
        toast.error("No se pudo obtener la información del recurso");
        return null;
    }
};