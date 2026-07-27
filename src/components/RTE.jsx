// import { Editor } from "@tinymce/tinymce-react";
import { Controller } from "react-hook-form";
import BundledEditor from "./BundledEditor";
// import { useSelector } from "react-redux";

// export default function RTE({ name, control, label,  }) {
export default function RTE({
    name,
    control,
    label,
    defaultValue = "<p>This is the initial content of the editor.</p>",
}) {
    // const isDarkMode = useSelector((state) => state.theme.isDarkMode);
    return (
        <div className="w-full">
            {label && (
                <label className="inline-block mb-1 pl-1 text-gray-800 dark:text-gray-100 text-[17px] font-medium">
                    {label}
                </label>
            )}
            <Controller
                name={name || "content"}
                control={control}
                render={({ field: { onChange } }) => (
                    // <Editor
                    //     initialValue={defaultValue}
                    //     init={{
                    //         initialValue: defaultValue,
                    //         height: 500,
                    //         menubar: true,
                    //         plugins: [
                    //             "image",
                    //             "advlist",
                    //             "autolink",
                    //             "lists",
                    //             "link",
                    //             "image",
                    //             "charmap",
                    //             "preview",
                    //             "anchor",
                    //             "searchreplace",
                    //             "visualblocks",
                    //             "code",
                    //             "fullscreen",
                    //             "insertdatetime",
                    //             "media",
                    //             "table",
                    //             "code",
                    //             "help",
                    //             "wordcount",
                    //             "anchor",
                    //         ],
                    //         toolbar:
                    //             "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
                    //         content_style:
                    //             "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
                    //     }}
                    //     onEditorChange={onChange}
                    // />
                    <BundledEditor
                        initialValue={defaultValue}
                        // initialValue="<p>This is the initial content of the editor.</p>"
                        init={{
                            // initialValue: "<p>This is the initial content of the editor.</p>",
                            height: 500,
                            menubar: true,
                            plugins: [
                                "image",
                                "advlist",
                                "autolink",
                                "lists",
                                "link",
                                "image",
                                "charmap",
                                "preview",
                                "anchor",
                                "searchreplace",
                                "visualblocks",
                                "code",
                                "fullscreen",
                                "insertdatetime",
                                "media",
                                "table",
                                "code",
                                "help",
                                "wordcount",
                                "anchor",
                            ],
                            toolbar:
                                "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help",
                            content_style:
                                // "body { font-family:Helvetica,Arial,sans-serif; font-size:14px; background-color: ; }",
                                "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
                            // `body { font-family:Helvetica,Arial,sans-serif; font-size:14px: background-color: black }`,
                            // selector: "textarea",
                            // skin: "oxide-dark",
                            // content_css: "dark",
                            promotion: false,
                        }}
                        onEditorChange={onChange}
                    />
                )}
            />
        </div>
    );
}
