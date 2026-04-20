import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SaveIcon from "@mui/icons-material/Save";
import {
  Alert,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import { useGetStudentQuery, useUpdateStudentMutation } from "@/features/students/api/studentsApi";
import { formatDate, statusLabel } from "@/shared/lib/format";
import { LoadingStudentDetail } from "@/widgets/students/LoadingStudentDetail";
import { ErrorStudentDetail } from "@/widgets/students/ErrorStudentDetail";
import { EditForm } from "./types";

export function StudentDetailPage() {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));
  const { id } = useParams();
  const numericId = Number(id);
  const navigate = useNavigate();
  const [saveNotice, setSaveNotice] = useState(false);

  const { data, isLoading, isError, error, refetch } = useGetStudentQuery(numericId, {
    skip: !Number.isFinite(numericId) || numericId <= 0,
  });

  const [updateStudent, { isLoading: isSaving }] = useUpdateStudentMutation();

  const form = useForm<EditForm>({
    defaultValues: { status: "active", managerComment: "" },
  });

  useEffect(() => {
    if (!data) return;
    form.reset({
      status: data.status,
      managerComment: data.managerComment ?? "",
    });
  }, [data, form]);

  const onSubmit = form.handleSubmit(async (values) => {
    if (!data) return;
    await updateStudent({ id: data.id, patch: { status: values.status, managerComment: values.managerComment } }).unwrap();
    form.reset(values);
    setSaveNotice(true);
  });

  if (!Number.isFinite(numericId) || numericId <= 0) {
    return <Alert severity="warning">Некорректный идентификатор.</Alert>;
  }

  if (isLoading) {
    return (
      <LoadingStudentDetail />
    );
  }

  if (isError || !data) {
    return (
      <ErrorStudentDetail error={error} refetch={refetch} />
    );
  }

  return (
    <Stack spacing={2}>
      <Button startIcon={<ArrowBackIcon />} component={RouterLink} to="/" variant="text" sx={{ alignSelf: "flex-start" }}>
        Назад к списку
      </Button>

      <Typography variant={isSmUp ? "h5" : "h6"} component="h1" fontWeight={600}>
        Карточка ученика
      </Typography>

      <Paper sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack spacing={2}>
          <Stack spacing={0.5}>
            <Typography variant="overline" color="text.secondary">
              Имя
            </Typography>
            <Typography variant="h6">{data.name}</Typography>
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Box flex={1}>
              <Typography variant="overline" color="text.secondary">
                Email
              </Typography>
              <Typography sx={{ wordBreak: "break-word" }}>{data.email}</Typography>
            </Box>
            <Box flex={1}>
              <Typography variant="overline" color="text.secondary">
                Телефон
              </Typography>
              <Typography sx={{ wordBreak: "break-word" }}>{data.phone}</Typography>
            </Box>
          </Stack>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Box flex={1}>
              <Typography variant="overline" color="text.secondary">
                Курс
              </Typography>
              <Typography sx={{ wordBreak: "break-word" }}>{data.course}</Typography>
            </Box>
            <Box flex={1}>
              <Typography variant="overline" color="text.secondary">
                Дата регистрации
              </Typography>
              <Typography>{formatDate(data.registeredAt)}</Typography>
            </Box>
          </Stack>
          <Box>
            <Typography variant="overline" color="text.secondary">
              Выполнено домашних заданий
            </Typography>
            <Typography variant="h6">{data.homeworkCompleted}</Typography>
          </Box>
        </Stack>
      </Paper>

      <Paper sx={{ p: { xs: 2, sm: 3 } }} component="form" onSubmit={onSubmit}>
        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
          Редактирование
        </Typography>
        <Stack spacing={2}>
          <Controller
            name="status"
            control={form.control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel id="detail-status-label">Статус</InputLabel>
                <Select {...field} labelId="detail-status-label" label="Статус">
                  <MenuItem value="active">{statusLabel.active}</MenuItem>
                  <MenuItem value="excluded">{statusLabel.excluded}</MenuItem>
                </Select>
              </FormControl>
            )}
          />
          <Controller
            name="managerComment"
            control={form.control}
            render={({ field }) => (
              <TextField {...field} label="Комментарий менеджера" multiline minRows={4} fullWidth />
            )}
          />
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button
              type="submit"
              variant="contained"
              startIcon={<SaveIcon />}
              disabled={isSaving || !form.formState.isDirty}
              fullWidth={!isSmUp}
              size="large"
            >
              {isSaving ? "Сохранение…" : "Сохранить изменения"}
            </Button>
            <Button
              type="button"
              variant="outlined"
              disabled={isSaving || !form.formState.isDirty}
              onClick={() => form.reset()}
              fullWidth={!isSmUp}
              size="large"
            >
              Сбросить
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <Button color="secondary" variant="text" onClick={() => navigate(-1)}>
        Вернуться назад
      </Button>

      <Snackbar
        open={saveNotice}
        autoHideDuration={3000}
        onClose={() => setSaveNotice(false)}
        message="Изменения сохранены"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Stack>
  );
}
