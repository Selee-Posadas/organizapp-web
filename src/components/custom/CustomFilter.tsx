import { Filter, type LucideIcon } from "lucide-react";
import { BrutalInput } from "./BrutalInput";

export interface FilterPillOption {
    id: string;
    label: string;
}

export interface FilterSelectOption {
    value: string;
    label: string;
}

interface CustomFilterProps {
    // Configuración de Búsqueda
    searchPlaceholder?: string;
    searchIcon?: LucideIcon;
    searchValue?: string;
    onSearchChange?: (value: string) => void;
    children?: React.ReactNode;

    // Configuración de Pills (ej: Estado / Prioridad)
    pillsLabel?: string;
    pillOptions?: FilterPillOption[];
    selectedPill?: string;
    onPillSelect?: (id: string) => void;

    // Configuración de Select / Dropdown (ej: Categorías / Materias)
    selectLabel?: string;
    selectOptions?: FilterSelectOption[];
    selectedSelectValue?: string;
    onSelectChange?: (value: string) => void;

    // Configuración del Segundo Select
    hasSecondSelect?: boolean;
    secondSelectLabel?: string;
    secondSelectOptions?: FilterSelectOption[];
    selectedSecondSelectValue?: string;
    onSecondSelectChange?: (value: string) => void;

    // Acción / Botón opcional a la derecha del buscador (ej: + Nueva Tarea)
    actionButton?: React.ReactNode;
}

export const CustomFilter = ({ ...filterProps }: CustomFilterProps) => {
    const { 
        searchPlaceholder = "Buscar...", searchIcon, searchValue, onSearchChange, 
        pillsLabel = "Filtrar:", pillOptions = [], selectedPill, onPillSelect, 
        selectLabel, selectOptions = [], selectedSelectValue, onSelectChange, 
        hasSecondSelect = false, secondSelectLabel, secondSelectOptions = [], selectedSecondSelectValue, onSecondSelectChange, 
        actionButton, children 
    } = filterProps;
    
    const hasPills = Boolean(pillOptions && pillOptions.length > 0 && onPillSelect);
    const hasSelect = Boolean(selectOptions && selectOptions.length > 0 && onSelectChange);

    return (
        <div className="bg-surface border-2 border-black p-4 md:p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] space-y-4 rounded-lg">

            <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                {onSearchChange && (
                    <div className="flex-1 max-w-md">
                        <BrutalInput
                            id="custom-filter-search-input"
                            type="text"
                            placeholder={searchPlaceholder}
                            value={searchValue}
                            onChange={(e) => onSearchChange(e.target.value)}
                            icon={searchIcon}
                            containerClassName="mb-0"
                        />
                    </div>
                )}
                {actionButton && <div className="flex-shrink-0">{actionButton}</div>}
            </div>

            {/* Sección Inferior: Pills y Selects */}
            {(hasPills || hasSelect || hasSecondSelect) && (
                /* 🔥 FIX RESPONSIVO: lg:flex-row y flex-wrap evitan que se rompa en tablets */
                <div className="flex flex-col lg:flex-row gap-4 pt-3 items-start lg:items-center justify-between flex-wrap">
                    
                    {/* Pills / Buttons */}
                    {hasPills && (
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-black uppercase flex items-center gap-1 text-black">
                                <Filter className="w-3.5 h-3.5" />
                                {pillsLabel}
                            </span>

                            {pillOptions.map((pill) => (
                                <button
                                    key={pill.id}
                                    type="button"
                                    onClick={() => onPillSelect!(pill.id)}
                                    className={`px-3 py-1 border-2 border-black font-black text-xs uppercase transition-all cursor-pointer ${selectedPill === pill.id
                                        ? "bg-[var(--accent-primary)] text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                        : "bg-white text-black hover:bg-gray-100"
                                        }`}
                                >
                                    {pill.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Contenedor de Selects (Agrupados) */}
                    {(hasSelect || hasSecondSelect) && (
                        <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4 w-full lg:w-auto">
                            
                            {/* Primer Select */}
                            {hasSelect && (
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                    {selectLabel && (
                                        <label
                                            htmlFor="custom-filter-select"
                                            className="text-xs font-black uppercase text-black whitespace-nowrap"
                                        >
                                            {selectLabel}
                                        </label>
                                    )}
                                    <select
                                        id="custom-filter-select"
                                        value={selectedSelectValue}
                                        onChange={(e) => onSelectChange!(e.target.value)}
                                        className="border-3 border-black p-1.5 font-bold text-xs bg-white text-black outline-none w-full sm:w-48 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        {selectOptions.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                            {/* Segundo Select (NUEVO) */}
                            {hasSecondSelect && (
                                <div className="flex items-center gap-2 w-full sm:w-auto">
                                    {secondSelectLabel && (
                                        <label
                                            htmlFor="custom-filter-second-select"
                                            className="text-xs font-black uppercase text-black whitespace-nowrap"
                                        >
                                            {secondSelectLabel}
                                        </label>
                                    )}
                                    <select
                                        id="custom-filter-second-select"
                                        value={selectedSecondSelectValue}
                                        onChange={(e) => onSecondSelectChange && onSecondSelectChange(e.target.value)}
                                        className="border-3 border-black p-1.5 font-bold text-xs bg-white text-black outline-none w-full sm:w-48 cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        {secondSelectOptions.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            )}

                        </div>
                    )}
                </div>
            )}
            
            {children}
        </div>
    );
};