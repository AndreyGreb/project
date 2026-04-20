import SearchIcon from "@mui/icons-material/Search";
import {
  Alert,
  Box,
  Button,
  FormControl,
  InputAdornment,
  InputLabel,
  LinearProgress,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link as RouterLink, useSearchParams } from "react-router-dom";
import { STUDENT_LIST_SCROLL_ROOT_MARGIN, STUDENT_NAME_SEARCH_DEBOUNCE_MS } from "@/features/students/model/apiConfig";
import { useGetStudentsInfiniteQuery } from "@/features/students/api/studentsApi";
import {
  parseStudentListParamsFromSearchParams,
  searchParamsAfterStudentNameChange,
  searchParamsAfterStudentSortChange,
  searchParamsAfterStudentStatusChange,
} from "@/features/students/lib/studentListUrl";
import type { StudentListParams } from "@/features/students/model/types";
import { useLoadMoreOnScroll } from "@/shared/hooks/useLoadMoreOnScroll";
import { statusLabel } from "@/shared/lib/format";
import { flattenPages } from "@/shared/lib/flattenPages";
import { StudentsListDesktop } from "@/widgets/students/StudentsListDesktop";
import { StudentsListMobile } from "@/widgets/students/StudentListMobile";

export function StudentsListPage() {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));
  const [searchParams, setSearchParams] = useSearchParams();
  const paramsFromUrl = useMemo(() => parseStudentListParamsFromSearchParams(searchParams), [searchParams]);

  const [localName, setLocalName] = useState(paramsFromUrl.name);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalName(paramsFromUrl.name);
  }, [paramsFromUrl.name]);

  useEffect(() => {
    const t = window.setTimeout(() => {
      if (localName === paramsFromUrl.name) return;
      setSearchParams(searchParamsAfterStudentNameChange(searchParams, localName.trim()), { replace: true });
    }, STUDENT_NAME_SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(t);
  }, [localName, paramsFromUrl.name, searchParams, setSearchParams]);

  const queryParams: StudentListParams = paramsFromUrl;

  const {
    data,
    isLoading,
    isFetching,
    isFetchingNextPage,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
  } = useGetStudentsInfiniteQuery(queryParams);

  const students = useMemo(() => flattenPages(data?.pages), [data?.pages]);

  const loadMore = useCallback(() => {
    void fetchNextPage();
  }, [fetchNextPage]);

  useLoadMoreOnScroll(
    sentinelRef,
    Boolean(hasNextPage),
    isFetchingNextPage,
    loadMore,
    STUDENT_LIST_SCROLL_ROOT_MARGIN,
  );

  const setStatusFilter = (status: StudentListParams["status"]) => {
    setSearchParams(searchParamsAfterStudentStatusChange(searchParams, status), { replace: true });
  };

  const setSortOrder = (order: "asc" | "desc") => {
    setSearchParams(searchParamsAfterStudentSortChange(searchParams, order), { replace: true });
  };

  const showTopProgress = isFetching && !isLoading && !isFetchingNextPage;

  return (
    <Stack spacing={2}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        alignItems={{ xs: "stretch", sm: "center" }}
        justifyContent="space-between"
      >
        <Typography variant={isSmUp ? "h5" : "h6"} component="h1" fontWeight={600}>
          Ученики
        </Typography>
        <Button
          variant="contained"
          component={RouterLink}
          to="/students/new"
          size="large"
          fullWidth={!isMdUp}
          sx={{ flexShrink: 0, maxWidth: { sm: 280 } }}
        >
          Создать ученика
        </Button>
      </Stack>

      <Paper sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Stack spacing={2}>
          <TextField
            label="Поиск по имени"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            fullWidth
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} useFlexGap flexWrap="wrap">
            <FormControl fullWidth sx={{ flex: { sm: "1 1 200px" }, minWidth: { sm: 200 } }}>
              <InputLabel id="status-filter-label">Статус</InputLabel>
              <Select
                labelId="status-filter-label"
                label="Статус"
                value={queryParams.status}
                onChange={(e) => setStatusFilter(e.target.value as StudentListParams["status"])}
              >
                <MenuItem value="all">Все</MenuItem>
                <MenuItem value="active">{statusLabel.active}</MenuItem>
                <MenuItem value="excluded">{statusLabel.excluded}</MenuItem>
              </Select>
            </FormControl>
            <Box sx={{ flex: { sm: "2 1 280px" }, minWidth: 0, width: { xs: "100%", sm: "auto" } }}>
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 0.5 }}>
                Сортировка по дате регистрации
              </Typography>
              {isMdUp ? (
                <ToggleButtonGroup
                  exclusive
                  size="small"
                  value={queryParams.sortOrder}
                  onChange={(_e, v) => v && setSortOrder(v)}
                >
                  <ToggleButton value="desc">Сначала новые</ToggleButton>
                  <ToggleButton value="asc">Сначала старые</ToggleButton>
                </ToggleButtonGroup>
              ) : (
                <FormControl fullWidth size="small">
                  <InputLabel id="sort-order-label">Порядок</InputLabel>
                  <Select
                    labelId="sort-order-label"
                    label="Порядок"
                    value={queryParams.sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as "asc" | "desc")}
                  >
                    <MenuItem value="desc">Сначала новые</MenuItem>
                    <MenuItem value="asc">Сначала старые</MenuItem>
                  </Select>
                </FormControl>
              )}
            </Box>
          </Stack>
        </Stack>
      </Paper>

      {isError && (
        <Alert
          severity="error"
          variant="outlined"
          sx={{ flexDirection: { xs: "column", sm: "row" }, alignItems: { xs: "stretch", sm: "center" }, gap: 1 }}
          action={
            <Button color="inherit" size="small" fullWidth={!isMdUp} sx={{ maxWidth: { sm: 160 } }} onClick={() => refetch()}>
              Повторить
            </Button>
          }
        >
          Не удалось загрузить список:{" "}
          {"status" in (error as object) ? String((error as { status?: unknown }).status) : "сеть или сервер недоступны"}
        </Alert>
      )}

      {showTopProgress && <LinearProgress sx={{ borderRadius: 1 }} />}

      {isMdUp && (
        <StudentsListDesktop students={students} isLoading={isLoading} isFetchingNextPage={isFetchingNextPage} hasNextPage={hasNextPage} loadMore={loadMore} />
      )}

      {!isMdUp && (
        <StudentsListMobile students={students} isLoading={isLoading} isFetchingNextPage={isFetchingNextPage} hasNextPage={hasNextPage} loadMore={loadMore} />
      )}
    </Stack>
  );
}
