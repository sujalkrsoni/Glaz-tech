"use client";

import dayjs from "dayjs";
import Modal from "./Modal";
import Header from "./table/Header";
import Filters from "./table/Filters";
import { toast } from "react-toastify";
import FormRenderer from "./FormRender";
import Table from "./table/TableComponent";
import Pagination from "./table/Pagination";
import { endpoints } from "@/data/endpoints";
import { usePathname } from "next/navigation";
import { Delete, Fetch } from "@/hooks/apiUtils";
import { ColConfig, FilterOption } from "@/hooks/types";
import ConfirmModal from "@/components/crud/ConfirmModal";
import React, {
  useState,
  useRef,
  useMemo,
  useEffect,
  useCallback,
} from "react";

interface TableColumn extends ColConfig {
  label: string;
  filterable?: boolean;
}

type SortDir = "asc" | "desc" | "-1" | "1" | null;

interface TableProps {
  data?: any;
  id?: string;
  type?: any;
  suffix?: string;
  headerLabel?: string;
  hideHeader?: any;
  typeAllowed?: boolean;
  columns: TableColumn[];
  operationsAllowed: any;
  columns2?: TableColumn[];
  defaultSortKey?: string;
  defaultSortDir?: SortDir;
  hideDateFilter?: boolean;
  hideEverything?: boolean;
  disableAutoFetch?: boolean;
  pagination_data?: Pagination;
  filterOptions?: FilterOption[];
  additionalFilters?: Record<string, any>;
}

interface Pagination {
  totalPages: number;
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
}

const TableComponent = <T extends { [key: string]: any }>({
  data,
  type,
  suffix,
  headerLabel,
  id = "",
  columns,
  columns2,
  hideHeader,
  typeAllowed,
  filterOptions,
  hideEverything,
  hideDateFilter,
  pagination_data,
  operationsAllowed,
  defaultSortKey = "",
  defaultSortDir = null,
  additionalFilters = {},
  disableAutoFetch = true,
}: TableProps) => {
  const pathname = usePathname();
  const [paginate, setPaginate] = useState<Pagination>({
    totalPages: pagination_data?.totalPages ?? 1,
    totalItems: pagination_data?.totalItems ?? 0,
    currentPage: pagination_data?.currentPage ?? 1,
    itemsPerPage: pagination_data?.itemsPerPage ?? 10,
  });
  const [activeStatus, setActiveStatus] = useState<
    "all" | "active" | "inactive"
  >("all");
  const [sort, setSortConfig] = useState<{
    key: string;
    direction: SortDir;
  }>({
    key: defaultSortKey,
    direction: defaultSortDir,
  });
  const [formData, setData] = useState<any>({});
  const [endDate, setEndDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedField, setSelectedField] = useState("");
  const [formConfig, setFormConfig] = useState<any>("");
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showBulkDeleteModal, setShowBulkDeleteModal] =
    useState<boolean>(false);
  const [filteredData, setFilteredData] = useState<Array<T>>(data ?? []);
  const isInitialMount = useRef(true);
  const paginateRef = useRef(paginate);
  // Store current filters before opening modal for edit
  const savedFiltersRef = useRef<{
    endDate: string;
    startDate: string;
    searchTerm: string;
    selectedField: string;
    activeStatus: "all" | "active" | "inactive";
    sort: { key: string; direction: SortDir };
    paginate: Pagination;
  } | null>(null);

  const shouldIncludeInFilters = (column: TableColumn) => {
    if (!column?.key) return false;
    if (column.filterable === false) return false;

    // Normalize to strings before lowercasing to avoid runtime errors
    const key = String(column.key).toLowerCase();
    const label = String(column.label || "").toLowerCase();
    const isDateLike =
      column.isDate ||
      (column as any).isTime ||
      (column as any).isAMPm ||
      key.includes("created") ||
      key.includes("updated") ||
      key.includes("date") ||
      key.includes("time") ||
      label.includes("created") ||
      label.includes("updated") ||
      label.includes("date") ||
      label.includes("time");
    const isBooleanLike =
      /^is[A-Z_]/.test((column as any).key) || key.startsWith("has");
    return !isDateLike && !isBooleanLike;
  };

  const resolvedFilterOptions = useMemo<FilterOption[]>(() => {
    const dedupe = new Set<string>();

    const normalizedOptions =
      filterOptions?.reduce<FilterOption[]>((acc, option) => {
        if (!option?.label) return acc;
        const matchedColumn =
          columns.find((col) => col.key === option.value) ||
          columns.find((col) => col.label === option.label);

        if (
          !matchedColumn ||
          dedupe.has((matchedColumn as any).key) ||
          !shouldIncludeInFilters(matchedColumn)
        )
          return acc;

        dedupe.add((matchedColumn as any).key);
        acc.push({
          value: matchedColumn.key as any,
          label: option.label || matchedColumn.label,
        });
        return acc;
      }, []) ?? [];

    if (normalizedOptions.length > 0) return normalizedOptions;

    return columns.reduce<FilterOption[]>((acc, column) => {
      if (!shouldIncludeInFilters(column) || dedupe.has((column as any).key))
        return acc;
      dedupe.add((column as any).key);
      acc.push({ label: column.label, value: (column as any).key });
      return acc;
    }, []);
  }, [columns, filterOptions]);

  const handleCloseModal = () => {
    setFormConfig("");
    setIsModalVisible(false);
    // Note: Filters are restored via handleSetFilteredData when form calls setFilteredData
  };

  const handleSearch = (searchTerm: string, selectedOption: string) => {
    if (searchTerm && searchTerm.length < 1)
      return toast.warn("Search term must be at least 1 characters");
    setSearchTerm(searchTerm);
    setSelectedField(selectedOption);
    fetchFilteredData({ search: searchTerm, selectedField: selectedOption });
  };

  const handleReset = async () => {
    setEndDate("");
    setStartDate("");
    setSearchTerm("");
    setSelectedField("");
    setActiveStatus("all");
    await fetchFilteredData({
      limit: 10,
      page: 1,
      end: "",
      start: "",
      sortkey: "",
      search: "",
      sortdir: "",
      status: "all",
    });
  };

  const fetchFilteredData = useCallback(
    async (filterParams: any = {}) => {
      // Use ref to read current pagination without it being a dependency
      // This avoids infinite loops when pagination state updates
      const currentPaginate = paginateRef.current;
      const currentPage = filterParams.hasOwnProperty("page")
        ? filterParams.page
        : currentPaginate.currentPage;
      const itemsPerPage = filterParams.hasOwnProperty("limit")
        ? filterParams.limit
        : currentPaginate.itemsPerPage;

      // Build data object - use passed params if they exist (even if empty string), otherwise use current state
      const normalizeSortDir = (value: SortDir) => {
        if (value === "1") return "asc";
        if (value === "-1") return "desc";
        return value;
      };

      const data = {
        end: filterParams.hasOwnProperty("end") ? filterParams.end : endDate,
        sortkey: filterParams.hasOwnProperty("key")
          ? filterParams.key
          : sort.key,
        start: filterParams.hasOwnProperty("start")
          ? filterParams.start
          : startDate,
        search: filterParams.hasOwnProperty("search")
          ? filterParams.search
          : searchTerm,
        sortdir: filterParams.hasOwnProperty("dir")
          ? filterParams.dir
          : sort.direction,
        status: filterParams.hasOwnProperty("status")
          ? filterParams.status
          : activeStatus,
        current: currentPage,
        limit: itemsPerPage,
        searchkey: filterParams.hasOwnProperty("selectedField")
          ? filterParams.selectedField
          : selectedField,
      };

      const sortDirValue = normalizeSortDir(data.sortdir);

      // Initialize query params
      const params: Record<string, any> = {
        page: data.current,
        limit: data.limit,
      };

      // Add status if applicable
      if (data.status !== "all") {
        params.status = data.status;
      }

      // Add search if valid
      if (data.search?.length > 0 && data.searchkey) {
        params.search = data.search;
        params.searchkey = data.searchkey;
      }

      // Add start date if valid
      if (data.start) {
        params.startDate = dayjs(data.start).format("YYYY-MM-DD");
      }

      // Add end date if valid
      if (data.end) {
        params.endDate = dayjs(data.end).format("YYYY-MM-DD");
      }

      // Add sorting details if valid
      if (data.sortkey) {
        params.sortKey = data.sortkey;
        params.sortDir = sortDirValue;
      }
      if (typeAllowed) params.type = type;

      // Add additional filters that should always be applied
      if (additionalFilters && Object.keys(additionalFilters).length > 0) {
        Object.assign(params, additionalFilters);
      }

      // Fetch data from endpoint
      const fetchEndpoint = endpoints[type]?.url;
      if (fetchEndpoint) {
        try {
          const response: any = await Fetch(
            fetchEndpoint + id,
            params,
            5000,
            true,
            false,
          );
          if (response?.success) {
            setFilteredData(response?.data?.result || []);
            setPaginate(response?.data?.pagination);
          }
        } catch (error) {
          console.log("Error fetching filtered data:", error);
        }
      }
    },
    [
      endDate,
      sort.key,
      sort.direction,
      startDate,
      searchTerm,
      activeStatus,
      selectedField,
      type,
      id,
      typeAllowed,
      additionalFilters,
    ],
  );

  useEffect(() => {
    // Only fetch if data is not provided or if we need to refresh
    if (pathname && !disableAutoFetch) {
      fetchFilteredData({});
    }
    // Mark initial mount as complete after pathname is available
    if (pathname) {
      isInitialMount.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, disableAutoFetch, data]);

  // Refetch when additionalFilters changes (but not on initial mount)
  useEffect(() => {
    // Only refetch if we've completed initial mount and conditions are met
    if (!isInitialMount.current && pathname && !disableAutoFetch && !data) {
      // Reset to page 1 when filters change
      fetchFilteredData({ page: 1 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [additionalFilters]);

  // Sync filteredData with data prop when it changes
  useEffect(() => {
    if (data) {
      setFilteredData(data);
    }
  }, [data]);

  useEffect(() => {
    if (!filteredData || filteredData.length === 0) {
      setSelectedIds([]);
      return;
    }
    const availableIds = new Set(
      filteredData.map((row: any) => row?._id).filter(Boolean),
    );
    setSelectedIds((prev) => prev.filter((id) => availableIds.has(id)));
  }, [filteredData]);

  // Update pagination when pagination_data prop changes
  useEffect(() => {
    if (pagination_data) {
      setPaginate(pagination_data);
    }
  }, [pagination_data]);

  // Keep ref in sync with pagination state
  useEffect(() => {
    paginateRef.current = paginate;
  }, [paginate]);

  useEffect(() => {
    if (isModalVisible) {
      document.body.style.overflow = "hidden"; // prevent overflow
    } else document.body.style.overflow = "scroll";
  }, [isModalVisible]);

  // Wrapper for setData to save filters before opening edit modal
  const handleSetData = useCallback(
    (data: any) => {
      // Save current filters before opening modal (only if not already saved)
      if (!savedFiltersRef.current) {
        savedFiltersRef.current = {
          endDate,
          startDate,
          searchTerm,
          selectedField,
          activeStatus,
          sort: { ...sort },
          paginate: { ...paginate },
        };
      }
      setData(data);
    },
    [
      endDate,
      startDate,
      searchTerm,
      selectedField,
      activeStatus,
      sort,
      paginate,
    ],
  );

  // Wrapper for setFilteredData to restore filters after form submission
  const handleSetFilteredData = useCallback(
    (newData: any) => {
      // If we have saved filters, restore them and use fetchFilteredData with saved filters instead
      if (savedFiltersRef.current) {
        const saved = savedFiltersRef.current;

        // Restore filter state values
        setEndDate(saved.endDate);
        setStartDate(saved.startDate);
        setSearchTerm(saved.searchTerm);
        setSelectedField(saved.selectedField);
        setActiveStatus(saved.activeStatus);
        setSortConfig(saved.sort);

        // Refetch with saved filters
        fetchFilteredData({
          end: saved.endDate,
          key: saved.sort.key,
          start: saved.startDate,
          search: saved.searchTerm,
          dir: saved.sort.direction,
          status: saved.activeStatus,
          page: saved.paginate.currentPage,
          selectedField: saved.selectedField,
          limit: saved.paginate.itemsPerPage,
        });

        // Clear saved filters after using them
        savedFiltersRef.current = null;
      } else {
        // Normal setFilteredData if no saved filters
        setFilteredData(newData);
      }
    },
    [fetchFilteredData],
  );

  const handleAdd = () => {
    // Save current filters before opening modal
    savedFiltersRef.current = {
      endDate,
      startDate,
      searchTerm,
      activeStatus,
      selectedField,
      sort: { ...sort },
      paginate: { ...paginate },
    };

    if (type === "Dispatch Record") {
      setData({ mode: "create" });
      setFormConfig("Split Dispatch");
    } else {
      setData({});
      setFormConfig("");
    }
    setIsModalVisible(true);
  };

  // if (filteredData.length === 0 && !isModalVisible)
  //   return (
  //     <NoDataFound
  //       type={type}
  //       handleAdd={handleAdd}
  //       handleReset={handleReset}
  //       operationsAllowed={operationsAllowed}
  //     />
  //   );

  const handleImport = () => {
    setIsModalVisible(true);
    setFormConfig("Import");
    setData({ formType: "Import", name: type });
  };

  const handleToggleRow = useCallback((id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return Array.from(next);
    });
  }, []);

  const handleToggleAll = useCallback((ids: string[], checked: boolean) => {
    if (!checked) return setSelectedIds([]);
    setSelectedIds(Array.from(new Set(ids)));
  }, []);

  const handleBulkDelete = async (ids: string[]) => {
    if (!type || !Array.isArray(ids) || ids.length === 0) return;
    const deleteEndpoint = endpoints[type]?.url;
    if (!deleteEndpoint) return;

    try {
      const baseEndpoint = deleteEndpoint.split("?")[0];
      for (const id of ids) {
        await Delete(`${baseEndpoint}/${id}`);
      }
      await fetchFilteredData({});
    } catch (error) {
      console.log("Bulk delete failed:", error);
    } finally {
      setSelectedIds([]);
      setShowBulkDeleteModal(false);
    }
  };

  return (
    <>
      {/* Modals */}
      <Modal
        width="w-4/5"
        isVisible={isModalVisible}
        onClose={handleCloseModal}
      >
        {type && formData && (
          <FormRenderer
            data={formData}
            setPaginate={setPaginate}
            onClose={handleCloseModal}
            setFilteredData={handleSetFilteredData}
            formType={formConfig ? formConfig : type}
          />
        )}
      </Modal>
      {operationsAllowed?.delete && (
        <Modal
          isVisible={showBulkDeleteModal}
          onClose={() => setShowBulkDeleteModal(false)}
        >
          <ConfirmModal
            data={selectedIds}
            onClose={() => setShowBulkDeleteModal(false)}
            handleAction={handleBulkDelete}
          />
        </Modal>
      )}

      {/* Header */}
      {!hideHeader && (
        <Header
          type={type}
          suffix={suffix}
          label={headerLabel}
          handleAdd={handleAdd}
          handleReset={handleReset}
          handleImport={handleImport}
          filteredData={filteredData}
          selectedCount={selectedIds.length}
          operationsAllowed={operationsAllowed}
          handleBulkDelete={() => setShowBulkDeleteModal(true)}
        />
      )}

      <div className="pt-3">
        {/* Search and Filters */}
        {!hideEverything && (
          <Filters
            endDate={endDate}
            paginate={paginate}
            startDate={startDate}
            searchTerm={searchTerm}
            setEndDate={setEndDate}
            handleSearch={handleSearch}
            setStartDate={setStartDate}
            setSearchTerm={setSearchTerm}
            hideDateFilter={hideDateFilter}
            filterOptions={resolvedFilterOptions}
            fetchFilteredData={fetchFilteredData}
          />
        )}

        {/* Table */}
        <Table
          sort={sort}
          type={type}
          setData={handleSetData}
          columns={columns as any}
          setPaginate={setPaginate}
          selectedIds={selectedIds}
          columns2={columns2 as any}
          filteredData={filteredData}
          setSortConfig={setSortConfig}
          setFormConfig={setFormConfig}
          onToggleRow={handleToggleRow}
          onToggleAll={handleToggleAll}
          setIsModalVisible={setIsModalVisible}
          operationsAllowed={operationsAllowed}
          fetchFilteredData={fetchFilteredData}
          setFilteredData={handleSetFilteredData}
          enableMultiSelect={operationsAllowed?.delete}
        />

        {/* Pagination */}
        {!hideEverything && (
          <Pagination
            paginate={paginate}
            fetchFilteredData={fetchFilteredData}
          />
        )}
      </div>
    </>
  );
};

export default TableComponent;
