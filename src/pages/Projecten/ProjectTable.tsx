import { Collapse } from "antd";
import { Project } from "../../common/types";
import ProjectContent from "./ProjectContent";
import { H2P } from "./styles";
import { DownCircleOutlined } from "@ant-design/icons";

const ProjectTable = (props: { ProjectenArray: Array<Project> }) => {
  return (
    <Collapse
      accordion
      expandIconPlacement="end"
      bordered={false}
      style={{ borderRadius: "25px 25px 0 0" }}
      expandIcon={({ isActive }) => (
        <DownCircleOutlined
          style={{ fontSize: "35px", color: "#fff", marginRight: "0.5em" }}
          rotate={isActive ? 0 : -90}
        />
      )}
      items={props.ProjectenArray.map((project: Project, index) => ({
        key: index,
        label: <H2P style={{ color: project.titleColor }}>{project.title}</H2P>,
        style: {
          backgroundColor: project.color,
          padding: "1em",
          borderRadius: index === 0 ? "25px 25px 0 0" : "0",
        },
        children: <ProjectContent project={project} />,
      }))}
    />
  );
};

export default ProjectTable;
