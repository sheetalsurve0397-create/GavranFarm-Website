import { queryOptions } from "@tanstack/react-query";
import { getFarm } from "./farm.functions";

export const farmQuery = () =>
  queryOptions({ queryKey: ["farm-records"], queryFn: () => getFarm() });
