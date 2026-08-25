import { reportExecutors } from "./report-service";

export const executeReport = async (
  reportKey: keyof typeof reportExecutors,
  params: any
) => {
  const executor = reportExecutors[reportKey];

  if (!executor) {
    throw new Error(`No existe un executor definido para: ${reportKey}`);
  }

  return executor(params);
};