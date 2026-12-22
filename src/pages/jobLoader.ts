import { LoaderFunctionArgs } from "react-router-dom";
import { getJobById } from "../lib/queries";
import { Job } from "../types";

const jobLoader = async ({ params }: LoaderFunctionArgs): Promise<Job | null> => {
  const { id } = params;
  if (!id) {
    return null;
  }
  return getJobById(id);
};

export default jobLoader;
