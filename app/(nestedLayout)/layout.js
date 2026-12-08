import SearchBar from "@/components/SearchBar";
import SideBar from "@/components/SideBar";

export default function NestedLayout({ children }) {
  return (
    <>
    <SideBar />
      <SearchBar />
      
      {children}
    </>
  );
}
