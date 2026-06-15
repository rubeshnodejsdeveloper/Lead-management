import Sidebar from "./Sidebar";

interface Props {
  children: React.ReactNode;
}

function PageWrapper({
  children,
}: Props) {
  return (
    <div className="layout">
      <Sidebar />

      <div className="content">
        {children}
      </div>
    </div>
  );
}

export default PageWrapper;