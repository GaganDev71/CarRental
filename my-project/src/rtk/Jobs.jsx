// pages/Jobs.js
import React, { memo, useState } from "react";
import {
  useGetDataQuery,
  usePostDataMutation,
  useDeleteDataMutation
} from "../features/api/apiSlice";
import AddJob from "./AddJob";

const Jobs = () => {
  const { data, isLoading, isError, isSuccess, error } = useGetDataQuery();

  const [addJob] = usePostDataMutation();
  let [deleteJob] = useDeleteDataMutation()
  console.log(data, isLoading, isError, isSuccess, error)


  const handleSubmit = async (form) => {
    await addJob(form);
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Jobs</h2>

      <AddJob handleSubmit={handleSubmit} />

      {data?.map((post) => (
        <div key={post.id}>
          <h4>{post.title}</h4>
          <h4>{post.body}</h4>
          <button onClick={() => { deleteJob(post.id) }}>delete</button>
        </div>
      ))}
    </div>
  );
};

export default memo(Jobs);
