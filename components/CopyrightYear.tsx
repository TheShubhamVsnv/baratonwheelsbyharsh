async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function CopyrightYear() {
  return <>{await getYear()}</>;
}
