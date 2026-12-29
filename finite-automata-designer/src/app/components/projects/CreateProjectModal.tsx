"use client";

import Link from "next/link";
import { EDITOR_TYPE_LABEL, EditorType, editorRoute } from "@/lib/automata/automatonTypes";

const OPTIONS: { type: EditorType; description: string; classes: string }[] = [
    {
        type: "DFSM",
        description: "Deterministic: each state has one transition per symbol.",
        classes: "text-blue-700 hover:border-blue-700 hover:bg-blue-50",
    },
    {
        type: "NDFSM",
        description: "Nondeterministic: a state can have several transitions for the same symbol.",
        classes: "text-purple-700 hover:border-purple-700 hover:bg-purple-50",
    },
    {
        type: "DRAW",
        description: "Draw a diagram freely, without simulating it.",
        classes: "text-green-700 hover:border-green-700 hover:bg-green-50",
    },
];

interface CreateProjectModalProps{
    onClose: () => void;
}

export function CreateProjectModal({ onClose }: CreateProjectModalProps){

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-project-title"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-6"
            >
                <div className="flex items-center justify-between mb-2">
                    <h2 id="create-project-title" className="text-2xl font-bold text-gray-800">
                        Create Project
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="text-gray-500 hover:text-gray-800 text-2xl transition"
                    >
                        ×
                    </button>
                </div>

                <p className="text-gray-600 mb-6">What would you like to build?</p>

                <div className="flex flex-col gap-3">
                    {OPTIONS.map(({ type, description, classes }) => (
                        <Link
                            key={type}
                            href={`${editorRoute(type)}?new=true`}
                            className={`rounded-lg border border-gray-300 p-4 transition ${classes}`}
                        >
                            <span className="block text-lg font-semibold">
                                {EDITOR_TYPE_LABEL[type]}
                            </span>
                            <span className="block text-sm text-gray-600">{description}</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}