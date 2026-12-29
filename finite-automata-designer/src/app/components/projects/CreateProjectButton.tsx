interface CreateProjectButtonProps{
    handleCreateProject: () => void;
}

export default function CreateProjectButton({
    handleCreateProject
}: CreateProjectButtonProps){
    return (
        <button
            onClick={handleCreateProject}
            className="bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-black transition"
        >
            + Create Project
        </button>
    );
}