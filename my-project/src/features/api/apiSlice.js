import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"


export let api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:3000/"
    }),
    tagTypes: ["Post"],
    endpoints: (builder) => ({
        getData: builder.query({
            query: () => "posts",
            providesTags: ['Post']
        }),
        postData: builder.mutation({
            query: (data) => ({ url: "posts", method: "POST", body: data }),
            invalidatesTags: ["Post"]
        }),
        deleteData: builder.mutation({
            query: (id) => ({
                url: "posts/" + id,
                method: "DELETE"
            }),
            invalidatesTags: ["Post"]
        })
    })
})

export let { useGetDataQuery, usePostDataMutation ,useDeleteDataMutation } = api;