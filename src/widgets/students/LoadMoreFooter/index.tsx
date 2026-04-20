import {
  Box,
  CircularProgress,
  Stack,
  Typography,
} from "@mui/material";
import { useRef } from "react";
import { STUDENT_LIST_SCROLL_ROOT_MARGIN } from "@/features/students/model/apiConfig";
import { useLoadMoreOnScroll } from "@/shared/hooks/useLoadMoreOnScroll";
import { LoadMoreFooterProps } from "./types";

export function LoadMoreFooter({students, isLoading, isFetchingNextPage, hasNextPage, loadMore}:LoadMoreFooterProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useLoadMoreOnScroll(
    sentinelRef,
    Boolean(hasNextPage),
    isFetchingNextPage,
    loadMore,
    STUDENT_LIST_SCROLL_ROOT_MARGIN,
  );

  if(!isLoading && students.length > 0) {

    return (
     <Box id="load-more-footer" ref={sentinelRef} sx={{ py: 2, minHeight: 56 }} aria-hidden>
      {isFetchingNextPage && (
         <Stack direction="row" justifyContent="center" alignItems="center" spacing={1}>
            <CircularProgress size={22} />
            <Typography variant="body2" color="text.secondary">
              Загружаем ещё…
            </Typography>
          </Stack>
      )}

      {
        !hasNextPage && (
          <Typography variant="caption" color="text.secondary" display="block" textAlign="center">
            Все ученики по текущим фильтрам загружены ({students.length})
          </Typography>
        )
      }
    </Box>
    )
  }

  return null
}
