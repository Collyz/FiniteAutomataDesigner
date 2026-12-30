interface CreateProjectButtonProps{
    handleCreateProject: () => void;
    hide?: boolean;
}

export default function CreateProjectButton({
    handleCreateProject,
    hide = false,
}: CreateProjectButtonProps){
    return (
        <button
            onClick={handleCreateProject}
            className="bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-black transition"
            hidden={hide}
        >
            + Create Project
        </button>
    );
}