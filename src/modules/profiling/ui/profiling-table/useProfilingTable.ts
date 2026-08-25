import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useLoaderStore } from "@global/store/loader/useLoader";
import { getSocketUrl } from "@global/utils/get-socket-url";
import { Client } from "@stomp/stompjs";
import { useMutation } from "@tanstack/react-query";
import { formatProfilingAdapter } from "modules/profiling/adapters/format-profiling.adapter";
import { useGetListProfilings } from "modules/profiling/hooks/useGetListProfilings";
import { GenerateReportProfilingRequest } from "modules/profiling/interfaces/profiling.interface";
import { useProfilingData } from "modules/profiling/provider/ProfilingDataProvider";
import { generateReportMasiveProfiling } from "modules/profiling/services/profiling.service";
import { useEffect } from "react";
import { toast } from "react-toastify";

export const useProfilingTable = () => {
	const setLoader = useLoaderStore((state) => state.setLoader);
	const { dataTable, handleChangeDataTable, userCode } = useProfilingData();

	//? saves the data for the first time in the state, this is how it is handled because the socket is triggered after an event, not at first
	const { isFetchingListProfilings } = useGetListProfilings({
		handleChangeDataTable
	});

	const socketUrl = getSocketUrl();

	useEffect(() => {
		console.log('Intentando conectar al WebSocket...');

		const stompClient = new Client({
			brokerURL: socketUrl,
			reconnectDelay: 5000,
			onConnect: () => {
				console.log('Conectado al WebSocket!');

				stompClient.subscribe('/topic/perfilamiento', (message) => {
					console.log('[Socket] /topic/perfilamiento → recibido', message);
					const data = JSON.parse(message.body);
					const formattedData = formatProfilingAdapter(data);
					handleChangeDataTable(formattedData);
				});

				stompClient.subscribe(`/topic/reporte/${userCode}`, (message) => {
					console.log(`[Socket] /topic/reporte/${userCode} → recibido`, message);
					const data = JSON.parse(message.body);
					const fileName = data.filename;

					const byteCharacters = atob(data.file);
					const byteArrays = [];

					for (let offset = 0; offset < byteCharacters.length; offset += 1024) {
						const slice = byteCharacters.slice(offset, offset + 1024);
						const byteNumbers = new Array(slice.length);
						for (let i = 0; i < slice.length; i++) {
							byteNumbers[i] = slice.charCodeAt(i);
						}
						byteArrays.push(new Uint8Array(byteNumbers));
					}

					const blob = new Blob(byteArrays, { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });

					const url = window.URL.createObjectURL(blob);
					const a = document.createElement("a");
					a.href = url;
					a.download = fileName;
					document.body.appendChild(a);
					a.click();
					a.remove();
					window.URL.revokeObjectURL(url);
				});
			},
			onStompError: (frame) => {
				console.error('Error en STOMP:', frame);
			},
			onWebSocketError: (event) => {
				console.error('Error en WebSocket:', event);
			},
		});

		stompClient.activate();

		return () => {
			stompClient.deactivate();
		};
	}, []);

	const { mutateAsync: downloadReport } = useMutation({
		mutationFn: (body: GenerateReportProfilingRequest) => {
			setLoader(true);
			return generateReportMasiveProfiling(body);
		},
		onError: (error) => {
			toast.error(error.message);
		},
		onSettled: () => {
			setLoader(false);
		}
	});

	const { parentRef, virtualizer } = useVirtualizedRows({
		items: dataTable,
		estimateSize: 50,
		overscan: 5,
	});

	return {
		parentRef,
		virtualizer,
		dataTable,
		isFetchingListProfilings,
		downloadReport,
		userCode
	};
};
