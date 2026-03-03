"use client";

import { useState } from "react";
import { ChevronRight, ArrowLeft, UploadCloud, Info } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import { createOrder } from "@/app/actions/orders";
import { useRouter } from "next/navigation";

const STEPS = ["Basic Info", "Requirements", "Timeline", "Review"];

export default function NewOrderPage() {
    const [currentStep, setCurrentStep] = useState(1);
    const [title, setTitle] = useState("");
    const [contentType, setContentType] = useState("");
    const [description, setDescription] = useState("");
    const [wordCount, setWordCount] = useState(1500);
    const [turnaround, setTurnaround] = useState("expedited");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const router = useRouter();

    const price = turnaround === "expedited" ? wordCount * 0.05 * 1.5 : wordCount * 0.05;

    const handleSubmit = async () => {
        setIsSubmitting(true);
        const res = await createOrder({
            title,
            content_type: contentType,
            description,
            word_count: wordCount,
            turnaround,
            price
        });
        if (res.success) {
            router.push("/dashboard/orders");
        } else {
            alert("Failed to create order: " + res.error);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto pb-12">
            <div className="mb-8">
                <Link href="/dashboard" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-4 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Back to Dashboard
                </Link>
                <h1 className="text-2xl font-bold text-gray-900">Create New Order</h1>
                <p className="text-gray-500 mt-1">Fill out the details below to request new content.</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Progress Stepper */}
                <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/50">
                    <nav aria-label="Progress">
                        <ol role="list" className="flex items-center justify-between">
                            {STEPS.map((step, index) => {
                                const stepIdx = index + 1;
                                const isCurrent = currentStep === stepIdx;
                                const isCompleted = currentStep > stepIdx;

                                return (
                                    <li key={step} className={clsx("relative flex flex-col items-center",
                                        index !== STEPS.length - 1 ? "flex-1" : ""
                                    )}>
                                        {/* Connecting line */}
                                        {index !== STEPS.length - 1 && (
                                            <div className="absolute top-4 left-1/2 w-full h-0.5 bg-gray-200" aria-hidden="true">
                                                <div className={clsx("h-full bg-primary-600 transition-all duration-300",
                                                    isCompleted ? "w-full" : isCurrent ? "w-1/2" : "w-0"
                                                )} />
                                            </div>
                                        )}

                                        <div className={clsx(
                                            "relative flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors z-10",
                                            isCompleted ? "border-primary-600 bg-primary-600 text-white" :
                                                isCurrent ? "border-primary-600 bg-white text-primary-600" :
                                                    "border-gray-300 bg-white text-gray-500"
                                        )}>
                                            {isCompleted ? (
                                                <svg className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                                                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                                </svg>
                                            ) : (
                                                <span className="text-sm font-medium">{stepIdx}</span>
                                            )}
                                        </div>
                                        <span className={clsx(
                                            "mt-2 text-xs font-semibold uppercase tracking-wider",
                                            isCurrent ? "text-primary-600" : isCompleted ? "text-gray-900" : "text-gray-500"
                                        )}>
                                            {step}
                                        </span>
                                    </li>
                                );
                            })}
                        </ol>
                    </nav>
                </div>

                {/* Form Area */}
                <div className="p-8">
                    {currentStep === 1 && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Basic Information</h2>

                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Order Title <span className="text-red-500">*</span></label>
                                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm outline-none transition-shadow" placeholder="e.g. Q3 SEO Blog Post about AI Trends" />
                                </div>

                                <div>
                                    <label htmlFor="contentType" className="block text-sm font-medium text-gray-700 mb-1">Content Type <span className="text-red-500">*</span></label>
                                    <select id="contentType" value={contentType} onChange={(e) => setContentType(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm bg-white outline-none transition-shadow">
                                        <option value="" disabled>Select content type</option>
                                        <option value="blog">Blog Article</option>
                                        <option value="product_description">Product Description</option>
                                        <option value="social_media">Social Media Copy</option>
                                        <option value="email">Email Newsletter</option>
                                        <option value="whitepaper">Whitepaper</option>
                                        <option value="case_study">Case Study</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Detailed Description <span className="text-red-500">*</span></label>
                                    <textarea id="description" rows={5} value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm outline-none transition-shadow" placeholder="Provide as much detail as possible about your requirements..."></textarea>
                                    <p className="mt-1 text-xs text-gray-500">Include your brand voice, formatting requirements, and key takeaways.</p>
                                </div>

                                <div className="col-span-full">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Attachments</label>
                                    <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-300 px-6 py-10 hover:bg-gray-50 transition-colors cursor-pointer">
                                        <div className="text-center">
                                            <UploadCloud className="mx-auto h-12 w-12 text-gray-400" aria-hidden="true" />
                                            <div className="mt-4 flex text-sm leading-6 text-gray-600 justify-center items-center">
                                                <span className="relative cursor-pointer rounded-md border-0 bg-transparent font-semibold text-primary-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-primary-600 focus-within:ring-offset-2 hover:text-primary-500">
                                                    <span>Upload a file</span>
                                                </span>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs leading-5 text-gray-500">PDF, DOCX, or Images up to 10MB</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Technical Requirements</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Target Word Count (~{wordCount} words)</label>
                                    <input type="range" value={wordCount} onChange={(e) => setWordCount(parseInt(e.target.value, 10))} className="w-full accent-primary-600 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer" min="500" max="5000" step="100" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Target Audience</label>
                                    <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow" placeholder="e.g. B2B SaaS Founders" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">SEO Keywords</label>
                                    <input type="text" className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-primary-500 focus:border-primary-500 outline-none transition-shadow" placeholder="e.g. AI trends, marketing (comma separated)" />
                                </div>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Timeline & Priority</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <label className="relative flex cursor-pointer rounded-lg border bg-white p-4 shadow-sm focus:outline-none border-gray-200 hover:border-primary-500 transition-colors">
                                    <input type="radio" name="turnaround" value="standard" checked={turnaround === "standard"} onChange={() => setTurnaround("standard")} className="sr-only" />
                                    <span className="flex flex-1">
                                        <span className="flex flex-col">
                                            <span className="block text-sm font-medium text-gray-900">Standard</span>
                                            <span className="mt-1 flex items-center text-sm text-gray-500">5-7 Business Days</span>
                                            <span className="mt-2 text-sm font-semibold text-gray-900">Base Price</span>
                                        </span>
                                    </span>
                                </label>

                                <label className={clsx("relative flex cursor-pointer rounded-lg border p-4 shadow-sm focus:outline-none transition-colors", turnaround === "expedited" ? "bg-primary-50 border-primary-600 ring-1 ring-primary-600" : "bg-white border-gray-200 hover:border-primary-500")}>
                                    <input type="radio" name="turnaround" value="expedited" checked={turnaround === "expedited"} onChange={() => setTurnaround("expedited")} className="sr-only" />
                                    <span className="flex flex-1">
                                        <span className="flex flex-col">
                                            <span className="block text-sm font-medium text-gray-900 text-primary-700">Expedited</span>
                                            <span className="mt-1 flex items-center text-sm text-gray-500">2-3 Business Days</span>
                                            <span className="mt-2 text-sm font-semibold text-gray-900 text-primary-900">+ 50%</span>
                                        </span>
                                    </span>
                                </label>

                            </div>
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3 text-blue-700 text-sm mt-4">
                                <Info className="w-5 h-5 flex-shrink-0" />
                                <p>Based on your selections, your estimated delivery date will be <strong>October 28, 2026</strong>.</p>
                            </div>
                        </div>
                    )}

                    {currentStep === 4 && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-2">Review & Submit</h2>

                            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                                <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-200">
                                    <span className="text-gray-500 text-sm">Order Title</span>
                                    <span className="col-span-2 text-gray-900 font-medium">{title || "Not specified"}</span>
                                </div>
                                <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-200">
                                    <span className="text-gray-500 text-sm">Content Type</span>
                                    <span className="col-span-2 text-gray-900 font-medium">{contentType ? contentType.replace("_", " ") : "Not specified"}</span>
                                </div>
                                <div className="grid grid-cols-3 gap-4 py-3 border-b border-gray-200">
                                    <span className="text-gray-500 text-sm">Word Count</span>
                                    <span className="col-span-2 text-gray-900 font-medium">{wordCount.toLocaleString()} words</span>
                                </div>
                                <div className="grid grid-cols-3 gap-4 py-3 border-b border-transparent">
                                    <span className="text-gray-500 text-sm">Turnaround</span>
                                    <span className="col-span-2 text-primary-700 font-medium shrink-0">{turnaround === "expedited" ? "Expedited (2-3 Days)" : "Standard (5-7 Days)"}</span>
                                </div>

                                <div className="pt-4 flex justify-between items-center text-lg font-bold text-gray-900 border-t border-gray-200">
                                    <span>Estimated Total Project Price</span>
                                    <span>${price.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer actions */}
                <div className="px-8 py-4 bg-gray-50/50 border-t border-gray-200 flex justify-between items-center">
                    <button
                        type="button"
                        onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                        className={clsx(
                            "px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none transition-colors",
                            currentStep === 1 ? "invisible" : ""
                        )}
                    >
                        Back
                    </button>

                    <button
                        type="button"
                        onClick={currentStep === 4 ? handleSubmit : () => setCurrentStep(Math.min(4, currentStep + 1))}
                        disabled={isSubmitting}
                        className="inline-flex items-center px-6 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:opacity-50"
                    >
                        {isSubmitting ? "Submitting..." : (currentStep === 4 ? "Submit Order" : "Next Step")}
                        {currentStep !== 4 && <ChevronRight className="w-4 h-4 ml-2" />}
                    </button>
                </div>
            </div>
        </div>
    );
}
