type CursorPaginationProps = {
  limit?: number;
  cursor?: string;
};

export const getCursorPagination = ({
  limit = 20,
  cursor,
}: CursorPaginationProps) => {

  return {

    take: limit,

    skip: cursor ? 1 : 0,

    ...(cursor && {
      cursor: {
        id: cursor,
      },
    }),
  };
};