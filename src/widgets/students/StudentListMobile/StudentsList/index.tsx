import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

import { formatDate, statusLabel } from "@/shared/lib/format";
import { StudentsListProps } from "./types";

export function StudentsList({students}:StudentsListProps) {
  return (
    <>
     {
       students.map((s) => (
              <Card key={s.id} variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent sx={{ "&:last-child": { pb: 2 } }}>
                  <Stack spacing={1.25}>
                    <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1}>
                      <Typography variant="subtitle1" component="h2" fontWeight={700} sx={{ wordBreak: "break-word", flex: 1 }}>
                        {s.name}
                      </Typography>
                      <Chip
                        size="small"
                        label={statusLabel[s.status]}
                        color={s.status === "active" ? "success" : "default"}
                        variant={s.status === "excluded" ? "outlined" : "filled"}
                        sx={{ flexShrink: 0 }}
                      />
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ wordBreak: "break-word" }}>
                      {s.email}
                    </Typography>
                    <Divider flexItem />
                    <Stack spacing={0.5}>
                      <Typography variant="caption" color="text.secondary">
                        Курс
                      </Typography>
                      <Typography variant="body2">{s.course}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Id
                        </Typography>
                        <Typography variant="body2">{s.id}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="caption" color="text.secondary" display="block">
                          Дата регистрации
                        </Typography>
                        <Typography variant="body2">{formatDate(s.registeredAt)}</Typography>
                      </Box>
                    </Stack>
                    <Button component={RouterLink} to={`/students/${s.id}`} variant="contained" fullWidth sx={{ mt: 0.5 }}>
                      Открыть
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            ))
     }
    </>
  );
}
