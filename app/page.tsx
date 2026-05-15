import { students } from "@/data/students";
import Header from "@/components/layout/Header";
import MapViewLoader from "@/components/map/MapViewLoader";

export default function HomePage() {
  return (
    <div className="h-full flex flex-col">
      <Header studentCount={students.length} />
      <MapViewLoader students={students} />
    </div>
  );
}
