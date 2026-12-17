import { useEffect, useState } from "react";
import { Box } from "@mui/material";
import Subheader from "../../components/Subheader/Subheader";
import RecordsTable from "../../components/RecordsTable/RecordsTable";
import UploadSplitterDocumentsModal from "../../components/UploadSplitterDocumentsModal/UploadSplitterDocumentsModal";
import { getProcessors } from "../../services/app.service";
import { RepoProcessor } from "../../types";
import { useUserContext } from "../../usercontext";
import { callAPI } from "../../util";

const TeamRecordsPage = () => {
  const { user, hasPermission } = useUserContext();
  const [collaborator, setCollaborator] = useState<string>(
    (user?.collaborator || "").toLowerCase()
  );
  const [splitterProcessors, setSplitterProcessors] = useState<RepoProcessor[]>([]);
  const [showSplitterModal, setShowSplitterModal] = useState(false);

  useEffect(() => {
    if (user?.collaborator) {
      setCollaborator(String(user.collaborator).toLowerCase());
    }
    callAPI(
      getProcessors,
      [],
      (data: {
        collaborator?: string;
        splitter_list?: RepoProcessor[];
        processor_list?: RepoProcessor[];
      }) => {
        if (data?.collaborator) {
          setCollaborator(String(data.collaborator).toLowerCase());
        }
        const splitters =
          data?.splitter_list ||
          (data?.processor_list || []).filter(
            (p) => p["Processor Type"]?.toLowerCase() === "splitter"
          );
        setSplitterProcessors(splitters);
      },
      () => {}
    );
  }, [user?.collaborator]);

  const isRrcCollaborator =
    collaborator === "rrc" ||
    String(user?.collaborator || "").toLowerCase() === "rrc";

  const styles = {
    outerBox: {
      backgroundColor: "#F5F5F6",
      height: "100vh"
    },
    innerBox: {
      paddingY: 5,
      paddingX: 5,
    },
  };

  return (
    <Box sx={styles.outerBox}>
      <Subheader
        currentPage="All Records"
        buttonName={isRrcCollaborator ? "Upload Splitter Documents" : undefined}
        handleClickButton={
          isRrcCollaborator ? () => setShowSplitterModal(true) : undefined
        }
        disableButton={!hasPermission("upload_document")}
      />
      <Box sx={styles.innerBox}>
        <RecordsTable
          location="team"
          params={{id: user?.default_team || ""}}
          handleUpdate={(e) => {console.log(e);}}
        />
      </Box>
      {isRrcCollaborator && showSplitterModal && (
        <UploadSplitterDocumentsModal
          setShowModal={setShowSplitterModal}
          splitterProcessors={splitterProcessors}
        />
      )}
    </Box>
  );
};

export default TeamRecordsPage;