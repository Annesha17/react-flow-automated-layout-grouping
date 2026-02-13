import React, { ReactNode, useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Handle, Position, NodeToolbar, useReactFlow } from '@xyflow/react';





import styles from './turbo_node.module.css';


export type TurboNodeData = {
  title: string;
  icon?: ReactNode;
  subline?: string;
  targets?: string[];
  key?: string;
  metadataInd?: boolean;
  id: string;
  position: any;
  direction: string;
  onAddClick: (nodeDetails: TurboNodeData) => {};
  harvestedfrom: string;
  searchKey: any;
  mouseHover?: any;
  datasource?: any;
  system?: any;
  assetType?: any;
  hideAddClickIcon?: boolean;
  isSelected?: boolean;
  isSidePanelOpened?: boolean;
  isContextNode: boolean;
  isZoomed: boolean;
  data_class: string;
  dq_score: string;
  type: string;
  forceToolbarVisible: boolean;
  metadataDetails: any;
  onNodeContextChange: (nodeDetails: TurboNodeData) => {};
  doContextChange: any;
  onOpenAssetSidePanel: (nodeDetails: TurboNodeData) => {};
  selectedTableName?: string;
  measuredHeight?: number;
  parentId?: string;
  isGroupNode?: boolean;
};

interface TurboProps {
  data: TurboNodeData;
  selectedTableName?: string;
}

export default function TurboNode(props: TurboProps) {
 
  const { fitView } = useReactFlow();
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [borderColor, setBorderColor] = useState('#ffffff');
  const isSearchHighlight = props.data.selectedTableName === props.data.title;
  const isNodeSelected = !!props.data.isSelected && !isSearchHighlight;
  const isSoftHighlight = !isNodeSelected && isSearchHighlight;
  const assetIconColorBg = useMemo(() => {
    const colorMapping: Record<string, Record<string, string>> = {
      ASSET: {
        DEFAULT: '#008DAA'
      },
      BUSINESS_ASSET: {
        'DATA ISSUE': '#E6A31D',
        DEFAULT: '#73478B'
      },
      DEFAULT: {
        DEFAULT: '#73478B'
      }
    };
    const typeMapping = colorMapping[props.data.type] || colorMapping.DEFAULT;
    return typeMapping[props.data.assetType] || typeMapping.DEFAULT;
  }, [props.data.type, props.data.assetType]);

  const nodeRef = useRef<HTMLDivElement>(null);
  const { fitBounds, getNode } = useReactFlow();

  const zoomToNode = useCallback(
    (nodeId: string) => {
      const node = getNode(nodeId);
      if (node?.position && node.width && node.height) {//check compatibility
        const { x, y } = node.position;
        const bounds = {
          x,
          y,
          width: node.width,
          height: node.height
        };
        fitBounds(bounds, { duration: 800, padding: 5 });
      } else {
        console.warn('Node not found or incomplete data for zoom:', nodeId, node);
      }
    },
    [getNode, fitBounds]
  );

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    if (isNodeSelected) {
      timer = setTimeout(() => {
        zoomToNode(props.data.id);
      }, 300);
    }
    return () => clearTimeout(timer);
  }, [isNodeSelected, props.data.id, zoomToNode]);

  const onIconClick = useCallback(
    (e: any) => {
      e.stopPropagation();

      props.data.onAddClick(props.data);
    },
    [props.data]
  );

  
  const divRef = useRef<HTMLDivElement>(null);



  
  return (
    <>
      <div
        className={styles.nodeExtensionWrapper}
        ref={nodeRef}
        data-node-id={props.data.isContextNode ? 'context-node' : ''}
      >
        <div
          className={(styles.node_wrapper)}
          style={{
            backgroundColor: backgroundColor,
            borderColor: isSoftHighlight ? 'lightblue' : borderColor,
            boxShadow: isSoftHighlight ? '0 0 10px lightblue' : 'none'
          }}
        >
          <div className={styles.nodeContentWrapper}>
            <div className={styles.nodeContentSection}>
              {props.data.icon && (
                <div
                  className={styles.assetIconWrapper}
                  style={{ fontSize: '24px', background: assetIconColorBg }}
                >
                  {props.data.icon}
                </div>
              )}
              <div style={{ padding: '4px' }}>
                <div>
                  {props.data.title.length > 20
                    ? props.data.title.slice(0, 20) + ' ...'
                    : props.data.title}
                </div>
                {props.data.subline && (
                  <div >
                    {props.data.subline.length > 20
                      ? props.data.subline.slice(0, 20) + ' ...'
                      : props.data.subline}
                  </div>
                )}
              </div>
            </div>
          </div>
          <Handle type='target' position={Position.Left} />
          <Handle type='source' position={Position.Right} />
        </div>
        {/* </Tooltip> */}
      </div>
     
    </>
  );
}
