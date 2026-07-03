type ApiWrappedResponse<T> = {
  data?: T;
  result?: T;
  records?: T;
};

export const unwrapData = <T>(responseData: T | ApiWrappedResponse<T>): T => {
  if (
    responseData &&
    typeof responseData === "object" &&
    !Array.isArray(responseData)
  ) {
    const wrapped = responseData as ApiWrappedResponse<T>;

    if (wrapped.data !== undefined) return wrapped.data;
    if (wrapped.result !== undefined) return wrapped.result;
    if (wrapped.records !== undefined) return wrapped.records;
  }

  return responseData as T;
};
