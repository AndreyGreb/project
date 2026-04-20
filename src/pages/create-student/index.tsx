import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useCreateStudentMutation } from "@/features/students/api/studentsApi";
import type { StudentStatus } from "@/features/students/model/types";
import { statusLabel } from "@/shared/lib/format";
import { ErrorCreateStudent } from "@/widgets/students/ErrorCreateStudent";
import { CreateForm, schema } from "./schema";

export function CreateStudentPage() {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up("sm"));
  const navigate = useNavigate();
  const [createStudent, { isLoading, isError, error, reset: resetMutation }] = useCreateStudentMutation();

  const form = useForm<CreateForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      course: "",
      status: "active",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    resetMutation();
      const created = await createStudent({
        name: values.name,
        email: values.email,
        phone: values.phone,
        course: values.course,
        status: values.status as StudentStatus,
      }).unwrap();
      navigate(`/students/${created.id}`);
  });

  return (
    <Stack spacing={2}>
      <Button startIcon={<ArrowBackIcon />} component={RouterLink} to="/" variant="text" sx={{ alignSelf: "flex-start" }}>
        К списку
      </Button>
      <Typography variant={isSmUp ? "h5" : "h6"} component="h1" fontWeight={600}>
        Новый ученик
      </Typography>

      {isError && (
        <ErrorCreateStudent error={error} reset={resetMutation} />
      )}

      <Paper sx={{ p: { xs: 2, sm: 3 } }} component="form" onSubmit={onSubmit} noValidate>
        <Stack spacing={2}>
          <TextField label="Имя" required fullWidth {...form.register("name")} error={!!form.formState.errors.name} helperText={form.formState.errors.name?.message} />
          <TextField
            label="Email"
            type="email"
            required
            fullWidth
            {...form.register("email")}
            error={!!form.formState.errors.email}
            helperText={form.formState.errors.email?.message}
          />
          <TextField
            label="Телефон"
            required
            fullWidth
            {...form.register("phone")}
            error={!!form.formState.errors.phone}
            helperText={form.formState.errors.phone?.message}
          />
          <TextField label="Курс" required fullWidth {...form.register("course")} error={!!form.formState.errors.course} helperText={form.formState.errors.course?.message} />
          <Controller
            name="status"
            control={form.control}
            render={({ field }) => (
              <FormControl fullWidth required error={!!form.formState.errors.status}>
                <InputLabel id="create-status-label">Статус</InputLabel>
                <Select {...field} labelId="create-status-label" label="Статус">
                  <MenuItem value="active">{statusLabel.active}</MenuItem>
                  <MenuItem value="excluded">{statusLabel.excluded}</MenuItem>
                </Select>
              </FormControl>
            )}
          />
          {form.formState.errors.status?.message && (
            <Typography variant="caption" color="error">
              {form.formState.errors.status.message}
            </Typography>
          )}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button type="submit" variant="contained" disabled={isLoading} size="large" fullWidth={!isSmUp}>
              {isLoading ? "Создание…" : "Создать"}
            </Button>
            <Button type="reset" variant="outlined" onClick={() => form.reset()} disabled={isLoading} size="large" fullWidth={!isSmUp}>
              Очистить
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Stack>
  );
}
