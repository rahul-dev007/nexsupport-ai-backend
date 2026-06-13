export const generateSku = (
  color?: string,
  size?: string
) => {

  const safeColor =
    color?.toUpperCase() || "NA";

  const safeSize =
    size?.toUpperCase() || "NA";

  const uniquePart =
    Date.now()
      .toString()
      .slice(-6);

  return `${safeColor}-${safeSize}-${uniquePart}`;
};