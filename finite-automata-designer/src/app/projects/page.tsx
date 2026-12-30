'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FiniteAutomaton } from "@/lib/shared/types";
import { getUserAutomata } from "@/lib/automata/queries";
import { deleteAutomaton, editAutomaton } from "@/lib/automata/mutations";
import { DeleteProjectModal } from "../components/projects/DeleteProjectModal";
import { EditProjectModal } from "../components/projects/EditProjectModal";
import SearchBar from "../components/projects/SearchBar";
import SortBar, { SortBy, SortDirection } from "../components/projects/SortBar";
import { useProjectFiltering } from "../hooks/useProjectFiltering";
import ProjectTypeFilter, { ProjectType } from "../components/projects/ProjectTypeFilter";
import ToastHost from "../components/misc/ToastHost";
import { showToast } from "@/lib/toast";
import ProjectGrid from "../components/projects/ProjectGrid";
import Loading from "../components/misc/Loading";
import CreateProjectButton from "../components/projects/CreateProjectButton";
import { CreateProjectModal } from "../components/projects/CreateProjectModal";

export default function AutomataPage() {
  const [machines, setMachines] = useState<FiniteAutomaton[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingProject, setDeletingProject] = useState<FiniteAutomaton | null>(null);
  const [editingProject, setEditingProject] = useState<FiniteAutomaton | null>(null);
  const [creatingProject, setCreatingProject] = useState<boolean>(false);
  const [searchTerms, setSearchTerms] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortBy>("updated_at");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");
  const [filterType, setFilterType] = useState<ProjectType>("all");

  const router = useRouter();

  const visibleProjects = useProjectFiltering({
    projects: machines,
    searchTerms: searchTerms,
    sortBy: sortBy,
    sortDirection: sortDirection,
    filterType: filterType,
  });

  useEffect(() => {
    async function loadMachines() {
      try{
        const automata = await getUserAutomata();
        setMachines(automata || []);
      }
      catch(error){
        console.error(error);
        showToast("Failed to retrieve user's projects: " + error, { color: "red", duration: 6000 });
      }
      finally{
        setLoading(false);
      }
      
    }

    loadMachines();
  }, [router]);

  const handleDelete = async (automatonId: string) => {
    try{
      await deleteAutomaton(automatonId);
      
      // Remove the deleted automaton from the machines array
      setMachines((prev) => prev.filter(project => project.id !== automatonId));

      showToast("Deleted project successfully!");
    }
    catch(error){
      console.error(error);
      showToast("Failed to delete selected project: " + error, { color: "red", duration: 6000 });
    }
    finally{
      setDeletingProject(null);
    }
  };

  const handleEdit = async (automatonId: string, name: string, description: string) => {
    try{

      const editedAutomaton = await editAutomaton(
        automatonId, 
        (name === "") ? null : name,
        (description === "") ? null : description,
      );
      
      setMachines((prev) => 
        prev.map((project) =>
          project.id === automatonId
            ? editedAutomaton
            : project
        )
      );

      showToast("Saved edit successfully!");
    }
    catch(error){
      console.error(error);
      showToast("Failed to save edit: " + error, { color: "red", duration: 6000 });
    }
    finally{
      setEditingProject(null);
    }
  };

  const handleCreate = () => {
    setCreatingProject(true);
  };

  if (loading) {
    return <Loading />;
  }

  return (
        <main className="min-h-screen bg-blue-100 p-6 md:p-10">
            {/* Renders toasts requested via showToast() on this page */}
            <ToastHost />

            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-4xl font-bold text-gray-800">
                        My Projects
                    </h1>

                    <CreateProjectButton 
                        handleCreateProject={handleCreate}
                        hide={machines.length === 0}
                    />
                </div>

                <div className="flex items-center justify-between gap-4 pb-4 mb-8 rounded-xl bg-white p-4 shadow">
                    <SearchBar
                        searchTerms={searchTerms}
                        placeholderText="Search projects..."
                        onChange={setSearchTerms}
                    />

                    <SortBar 
                        sortBy={sortBy}
                        sortDirection={sortDirection}
                        onSortByChange={(sortBy: SortBy) => setSortBy(sortBy)}
                        onDirectionChange={(direction: SortDirection) => setSortDirection(direction)}
                    />

                    <ProjectTypeFilter
                      filterType={filterType}
                      onFilterChange={(filterType: ProjectType) => setFilterType(filterType)}
                    />
                </div>

                <ProjectGrid 
                  totalProjects={machines.length}
                  visibleProjects={visibleProjects}
                  onDelete={setDeletingProject}
                  onEdit={setEditingProject}
                  onCreate={handleCreate}
                />
            </div>

            { deletingProject &&
                <DeleteProjectModal 
                    name={deletingProject.name}
                    onDelete={() => handleDelete(deletingProject.id)}
                    onClose={() => setDeletingProject(null)}
                />
            }

            { editingProject &&
                <EditProjectModal 
                    id={editingProject.id}
                    initialName={editingProject.name}
                    initialDescription={editingProject.description}
                    onSave={handleEdit}
                    onClose={() => setEditingProject(null)}
                />
            }

            { creatingProject && 
                <CreateProjectModal 
                    onClose={() => setCreatingProject(false)}
                />
            }
        </main>
    );
}
