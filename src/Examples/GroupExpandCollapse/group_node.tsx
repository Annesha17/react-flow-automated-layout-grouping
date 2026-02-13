
import {
  Handle,
  Position,
} from '@xyflow/react';


// Define some padding for around the child nodes within the group
const padding = 20;

export type GroupNodeData = {
  title: string;
  targets?: string[];
  key?: string;
  metadataInd?: boolean;
  id: string;
  position: any;
  harvestedfrom: string;
  searchKey: any;
  mouseHover?: any;
  icon?: any;
  isSelected?: boolean;
  isSidePanelOpened?: boolean;
  onOpenProcessSidePanel?: (nodeDetails: GroupNodeData) => {};
  onCollapsedGroupNode?: (parentId: string, isCollapsed: boolean) => {};
  childNodes?: any;
  measuredHeight?: any;
  width?: any;
  isCollapsedGroupNode?: boolean;
};

interface GroupNodeProps {
  data: GroupNodeData;
}

export default function GroupNode(props: any) {

  const handleCollapse = () => {
    console.log("in handle collapse--", props.data);
    props.data.onCollapsedGroupNode?.(props.data.id, !props.data.isCollapsedGroupNode);
  };

  return (
    <div
      className='nowheel'
    >
      <div>
        {props.data.id}
        <button onClick={handleCollapse}>{`Click me to ${props.data.isCollapsedGroupNode ? 'expand' : 'collapse'}`}</button>
      </div>
      <Handle type='target' position={Position.Left} />
      <Handle type='source' position={Position.Right} />
    </div>
  );
}
