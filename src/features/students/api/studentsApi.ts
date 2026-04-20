import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { STUDENTS_API_CACHE_TTL_SEC } from "../model/apiConfig";
import { buildStudentsListSearchParams, getStudentsListNextPageParam } from "../lib/studentListQueryArgs";
import { Student, StudentCreatePayload, StudentListParams, StudentUpdatePayload } from "../model/types";
import { flattenPages } from "@/shared/lib/flattenPages";
import { buildCreateStudentRequestBody } from "../lib/createStudentBody";

export { STUDENTS_SCROLL_PAGE_SIZE } from "../model/apiConfig";

export const studentsApi = createApi({
  reducerPath: "studentsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  tagTypes: ["Student"],
  keepUnusedDataFor: STUDENTS_API_CACHE_TTL_SEC,
  refetchOnMountOrArgChange: STUDENTS_API_CACHE_TTL_SEC,
  endpoints: (builder) => ({
    getStudents: builder.infiniteQuery<Student[], StudentListParams, number>({
      infiniteQueryOptions: {
        initialPageParam: 1,
        getNextPageParam: (lastPage, _allPages, lastPageParam) =>
          getStudentsListNextPageParam(lastPage, lastPageParam),
      },
      async queryFn({ pageParam, queryArg }, _api, _extraOptions, fetchWithBQ) {
        const url = `/students?${buildStudentsListSearchParams(queryArg, pageParam).toString()}`;
        const result = await fetchWithBQ({ url, method: "GET" });
        if (result.error) {
          return { error: result.error };
        }
        return { data: result.data as Student[] };
      },
      providesTags: (result) => {
        const all = flattenPages(result?.pages);
        return all.length
          ? [...all.map(({ id }) => ({ type: "Student" as const, id })), { type: "Student", id: "LIST" }]
          : [{ type: "Student", id: "LIST" }];
      },
    }),
    getStudent: builder.query<Student, number>({
      query: (id) => `/students/${id}`,
      providesTags: (_r, _e, id) => [{ type: "Student", id }],
    }),
    createStudent: builder.mutation<Student, StudentCreatePayload>({
      query: (body) => ({
        url: "/students",
        method: "POST",
        body: buildCreateStudentRequestBody(body),
      }),
      invalidatesTags: [{ type: "Student", id: "LIST" }],
    }),
    updateStudent: builder.mutation<Student, { id: number; patch: StudentUpdatePayload }>({
      query: ({ id, patch }) => ({
        url: `/students/${id}`,
        method: "PATCH",
        body: patch,
      }),
      invalidatesTags: (_r, _e, { id }) => [
        { type: "Student", id },
        { type: "Student", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetStudentsInfiniteQuery,
  useGetStudentQuery,
  useCreateStudentMutation,
  useUpdateStudentMutation,
} = studentsApi;
