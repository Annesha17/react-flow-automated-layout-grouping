import React, { ReactNode, useRef, useCallback } from 'react';
import { Handle, Position, NodeToolbar } from '@xyflow/react';



  

import styles from './custom_edge.module.css';



export type ProcessNodeData = {
  title: string;
  targets?: string[];
  key?: string;
  metadataInd?: boolean;
  id: string;
  position: any;
  harvestedfrom: string;
  searchKey: any;
  mouseHover?: any;
  icon?: ReactNode;
  isSelected?: boolean;
  isSidePanelOpened?: boolean;
  onOpenProcessSidePanel?: (nodeDetails: ProcessNodeData) => {};
};

interface ProcessNodeProps {
  data: ProcessNodeData;
}

export default function ProcessNode(props: ProcessNodeProps) {
  const divRef = useRef<HTMLDivElement>(null);




  const handleOpenSidePanel = useCallback(
    (e: any) => {
      e.stopPropagation();
      props.data.onOpenProcessSidePanel?.(props.data);
    },
    [props.data]
  );

  return (
    <>
     
      <div>
        <div
          style={{
            position: 'relative'
          }}
          className={styles.process_wrapper}
        >
          <div
            className={styles.process_icon_outer_wrapper}
          >
            
          </div>
        </div>
        <Handle type='target' position={Position.Left} />
        <Handle type='source' position={Position.Right} />
      </div>
    </>
  );
}
