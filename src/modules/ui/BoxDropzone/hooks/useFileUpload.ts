
import { useCallback, useMemo, useState, useRef, useEffect } from "react";
import { FileStatus, FilesType } from "../interfaces/dropzone.interface";
import { useDropzone } from "react-dropzone";
import { getAcceptedFileTypes } from "@global/utils/fileUtils";
import { toast } from "react-toastify";

interface IFileUpload {
	maxFiles: number;
	typeFile: FilesType;
	defaultValue: File[];
	simulateUpload?: boolean;
}

export const useFileUpload = ({ maxFiles, typeFile, defaultValue, simulateUpload }: IFileUpload) => {
	const [files, setFiles] = useState<File[]>(defaultValue);
	const [previewFile, setPreviewFile] = useState(false);
	const [filePdf, setFilePdf] = useState<File | null>(null);
	const [fileStatuses, setFileStatuses] = useState<Record<string, FileStatus>>({});
	const intervalsRef = useRef<Record<string, NodeJS.Timeout>>({});

	const handleOpenPreviewFile = (file: File) => {
		if (file.type !== 'application/pdf') {
			toast.error("Solo se puede visualizar archivos PDF");
			return;
		}

		setPreviewFile(true);
		setFilePdf(file);
	};

	const handleRemoveFile = (file: File) => {
		const newFiles = files.filter((f) => f !== file);
		handleChangeFiles(newFiles);
	};

	const handleClosePreviewFile = () => {
		setPreviewFile(false);
	};

	const clearAllIntervals = useCallback(() => {
		Object.values(intervalsRef.current).forEach(interval => clearInterval(interval));
		intervalsRef.current = {};
	}, []);

	const isAllCompleted = useMemo(() => {
		if (!simulateUpload) return true;
		return files.length > 0 && files.every((file) => fileStatuses[file.name]?.completed);
	}, [files, fileStatuses, simulateUpload]);

	const simulateFileUpload = useCallback((file: File) => {
		if (intervalsRef.current[file.name]) {
			clearInterval(intervalsRef.current[file.name]);
		}

		const duration = Math.max(3000, Math.min(10000, file.size / 100));
		const steps = Math.max(6, Math.ceil(duration / 500));
		const step = 100 / steps;

		let currentStep = 0;

		intervalsRef.current[file.name] = setInterval(() => {
			setFileStatuses((prev) => {
				currentStep++;

				if (currentStep >= steps) {
					clearInterval(intervalsRef.current[file.name]);
					delete intervalsRef.current[file.name];
					return { ...prev, [file.name]: { progress: 100, completed: true } };
				}

				const newProgress = currentStep === steps - 1
					? 99
					: Math.min(Math.round(step * currentStep), 99);

				return {
					...prev,
					[file.name]: { progress: newProgress, completed: false }
				};
			});
		}, Math.floor(duration / steps));
	}, []);

	const onDrop = useCallback((acceptedFiles: File[]) => {
		setFiles((prev) => [...prev, ...acceptedFiles]);

		if (simulateUpload) {
			const newStatuses = acceptedFiles.reduce((acc, file) => {
				acc[file.name] = { progress: 0, completed: false };
				return acc;
			}, {} as Record<string, { progress: number; completed: boolean; }>);

			setFileStatuses((prev) => ({ ...prev, ...newStatuses }));

			acceptedFiles.forEach(simulateFileUpload);
		}

	}, [simulateFileUpload]);

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
		accept: getAcceptedFileTypes(typeFile),
		maxFiles,
	});

	const handleChangeFiles = useCallback((newFiles: File[]) => {
		clearAllIntervals();
		setFiles(newFiles);

		if (!simulateUpload) return;

		const newStatuses = newFiles.reduce((acc, file) => {
			const isDefaultFile = defaultValue.some(
				(defaultFile) => defaultFile.name === file.name
			);

			acc[file.name] = {
				progress: isDefaultFile ? 100 : 0,
				completed: isDefaultFile
			};
			return acc;
		}, {} as Record<string, { progress: number; completed: boolean; }>);

		setFileStatuses(newStatuses);
		newFiles
			.filter((file) => !defaultValue.some((df) => df.name === file.name))
			.forEach(simulateFileUpload);
	}, [simulateFileUpload, clearAllIntervals]);

	const onReset = () => {
		setFiles([]);
		setFileStatuses({});
	};


	useEffect(() => {
		if (defaultValue.length > 0) {
			handleChangeFiles(defaultValue);
		}
	}, [defaultValue]);


	useEffect(() => {
		return () => {
			clearAllIntervals();
		};
	}, [clearAllIntervals]);

	return {
		files,
		fileStatuses,
		onDrop,
		isAllCompleted,
		clearAllIntervals,
		getRootProps,
		getInputProps,
		isDragActive,
		previewFile,
		filePdf,
		handleOpenPreviewFile,
		handleRemoveFile,
		handleClosePreviewFile,
		setFiles,
		onReset
	};
};