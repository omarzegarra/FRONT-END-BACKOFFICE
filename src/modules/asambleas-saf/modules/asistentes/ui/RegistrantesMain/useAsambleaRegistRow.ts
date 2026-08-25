

export const useAsambleaRegistRow = () => {

    //const { mutateAsyncDownload } = useDownloadDocConvocatoria();

    const handleOpenUrlJoinWebinar = (urlZoomWebinar: string) => {
        console.log('urlZoomWebinar', urlZoomWebinar);

        if (!!urlZoomWebinar) {
            window.open(urlZoomWebinar, "_blank");
        }
    }

    return {
        handleOpenUrlJoinWebinar
    }
}