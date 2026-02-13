import { useCallback, useState, useEffect, useMemo, useRef } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import TurboNode, { TurboNodeData } from './turbo_node.tsx';
import ProcessNode, { ProcessNodeData } from './process_node.tsx';
import GroupNode, { GroupNodeData } from './group_node.tsx';

import {
  Background,
  ReactFlow,
  addEdge,
  ConnectionLineType,
  useNodesState,
  useEdgesState,
  Connection,
  Node,
  Edge,
  Controls,
  useReactFlow
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import '@xyflow/react/dist/style.css';
import styles from './lineage.module.css';
const nodeTypes = {
  turbo: TurboNode,
  processType: ProcessNode,
  group: GroupNode
};


//import { initialNodes, initialEdges } from '..//initialElements';
import { LayoutProvider, LayoutControls } from '../../LayoutContext';
const response = {
  data: []
};

const LineageData = [
  {
    id: 'ded620ce-dac2-3887-9d32-7d45d3ca8524',
    key: 'ded620ce-dac2-3887-9d32-7d45d3ca8524',
    title: 'ded620ce-dac2-3887-9d32-7d45d3ca8524',
    type: 'PROCESS',
    targets: ['BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD'],
    metadataind: true,
    extent: 'parent',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent2',
    position: {
      x: 0,
      y: 0
    },
    harvestedfrom: 'BIGQUERY'
  },
  
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report1',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report1',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report1',
    type: 'BUSINESSASSET',
    targets: [],
    extent: 'parent',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric1',
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'downstream',
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report2',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report2',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report2',
    type: 'BUSINESSASSET',
    targets: [],
    extent: 'parent',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric1',
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'downstream',
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric1',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric1',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric1',
    type: 'BUSINESSASSET',
    targets: [],
    isGroupNode: true,
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'downstream',
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report3',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report3',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report3',
    type: 'BUSINESSASSET',
    targets: [],
    extent: 'parent',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric2',
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'downstream',
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report4',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report4',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report4',
    type: 'BUSINESSASSET',
    targets: [],
    extent: 'parent',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric2',
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'downstream',
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report5',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report5',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report5',
    type: 'BUSINESSASSET',
    targets: [],
    extent: 'parent',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric2',
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'downstream',
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric2',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric2',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Metric2',
    type: 'BUSINESSASSET',
    targets: [],
    isGroupNode: true,
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'downstream',
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent2',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent2',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent2',
    targets: [],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    type: 'ASSET',

    expandParent: true,
    isGroupNode: true,
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent1' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent1',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent1',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent1',
    targets: [],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    type: 'ASSET',

    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent2',
    extent: 'parent',
    expandParent: true,
    isGroupNode: true,
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent1' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||CONSUMER_HOUSEHOLD',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||CONSUMER_HOUSEHOLD',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||CONSUMER_HOUSEHOLD',
    targets: [],

    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    type: 'ASSET',
    expandParent: true,
    isGroupNode: true,
    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent1',
    extent: 'parent',
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||CONSUMER_HOUSEHOLD' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child1',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child1',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child1',
    type: 'ASSET',
    targets: ['ded620ce-dac2-3887-9d32-7d45d3ca8524'],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||CONSUMER_HOUSEHOLD',
    extent: 'parent',
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child1' },
    position: {
      x: 0,
      y: 0
    }
  },
  
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child2',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child2',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child2',
    type: 'ASSET',
    targets: ['ded620ce-dac2-3887-9d32-7d45d3ca8524'],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||CONSUMER_HOUSEHOLD',
    extent: 'parent',
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child2' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child3',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child3',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child3',
    type: 'ASSET',
    targets: ['ded620ce-dac2-3887-9d32-7d45d3ca8524'],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||CONSUMER_HOUSEHOLD',
    extent: 'parent',
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child3' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child4',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child4',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child4',
    type: 'ASSET',
    targets: ['ded620ce-dac2-3887-9d32-7d45d3ca8524'],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||CONSUMER_HOUSEHOLD',
    extent: 'parent',
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child4' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Schema',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Schema',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Schema',
    targets: [],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    type: 'ASSET',

    //parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Parent2',
    //extent: 'parent',
    expandParent: true,
    isGroupNode: true,
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Schema' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database',
    targets: [],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    type: 'ASSET',

    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Schema',
    extent: 'parent',
    expandParent: true,
    isGroupNode: true,
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    type: 'ASSET',
    //targets: ['4a9ae73e-1c0f-3063-a225-bd94d5e5c84d'],
    targets: [
      'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report1',
      'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report2',
      'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report3',
      'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report4',
      'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report5'
    ],
    metadataind: true,
    datasource: 'BIGQUERY',
    extent: 'parent',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database',
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database2',
    key: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database2',
    title: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database2',
    targets: [],
    metadataind: true,
    datasource: 'BIGQUERY',
    direction: 'upstream',
    type: 'ASSET',

    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Schema',
    extent: 'parent',
    expandParent: true,
    isGroupNode: true,
    data: { label: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database2' },
    position: {
      x: 0,
      y: 0
    }
  },
  {
    id: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  table',
    key: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  table',
    title: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  table',
    type: 'ASSET',
    targets: [],
    //targets: ['4a9ae73e-1c0f-3063-a225-bd94d5e5c84d'],
    metadataind: true,
    datasource: 'BIGQUERY',
    extent: 'parent',
    parentId: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Database2',
    position: {
      x: 0,
      y: 0
    }
  }
];


export const initialEdges = [
  {
    id: 'eded620ce-dac2-3887-9d32-7d45d3ca8524-BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    source: 'ded620ce-dac2-3887-9d32-7d45d3ca8524',
    target: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD'
  },
  {
    id: 'eBIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child1-ded620ce-dac2-3887-9d32-7d45d3ca8524',
    source: 'BIGQUERY||TABLE||WMT-EDW-PROD||US_WM_MB_TABLES||Child1',
    target: 'ded620ce-dac2-3887-9d32-7d45d3ca8524'
  },
  {
    id: 'e4a9ae73e-1c0f-3063-a225-bd94d5e5c84d-BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||BEST_OLD_CONSUMERS',
    source: '4a9ae73e-1c0f-3063-a225-bd94d5e5c84d',
    target: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||BEST_OLD_CONSUMERS'
  },
  {
    id: 'eBIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD-4a9ae73e-1c0f-3063-a225-bd94d5e5c84d',
    source: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    target: '4a9ae73e-1c0f-3063-a225-bd94d5e5c84d'
  },
  {
    id: 'eBIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD-BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report1',
    source: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    target: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report1'
  },
  {
    id: 'eBIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD-BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report2',
    source: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    target: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report2'
  },
  {
    id: 'eBIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD-BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report3',
    source: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    target: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report3'
  },
   {
    id: 'eBIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD-BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report4',
    source: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    target: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report4'
  },
  {
    id: 'eBIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD-BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report5',
    source: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||  NO_ID_CONSUMER_HOUSEHOLD',
    target: 'BIGQUERY||TABLE||WMT-EDW-DATA-LOADS-PROD||WM_UTIL||Report5'
  }
];
// Main component using the new LayoutContext
const BasicFlowLayout = () => {
  const { fitView } = useReactFlow();
  let onCollapsedGroupNode: any;
  
  const findChildNodesByParentId = (nodes: any[], parentId: string) => {
    return nodes.filter((item) => item.parentId === parentId);
  };
  const getLineageNodes = useCallback(
    (data: any[], onCollapsedGroupNodeCallback: any) => {
      let combineNodes: any[] = [];
      if (data?.length) {
        combineNodes = data.map((node) => {
          //add group node type
          if (node.isGroupNode) {
            node.onCollapsedGroupNode = onCollapsedGroupNodeCallback;
            node.isCollapsedGroupNode = node.isCollapsedGroupNode || false;
            //node.hidden = false;
            node.childNodes = findChildNodesByParentId(data, node.id);
            let groupLineageNode: Node<GroupNodeData> = {
              id: node.id,
              position: node.position,
              data: node,
              type: 'group',
              hidden: node.hidden || false
            };
            if (node.parentId) {
              groupLineageNode.extent = node.extent;
              groupLineageNode.parentId = node.parentId;
            }
            return groupLineageNode;
          } else if (node.nodeType === 'PROCESS') {
            //node.onOpenProcessSidePanel = onOpenProcessSidePanel;
            let processLineageNode: Node<ProcessNodeData> = {
              id: node.id,
              position: node.position,
              data: node,
              type: 'processType',
              style: {
                width: 60,
                height: 60
              },
              width: 60,
              height: 60
            };
            if (node.parentId) {
              processLineageNode.extent = node.extent;
              processLineageNode.parentId = node.parentId;
            }
            return processLineageNode;
          } else {
            //node.onAddClick = onAddIconClick;
            //node.onNodeContextChange = onNodeContextChange;
            //node.onOpenAssetSidePanel = onOpenAssetSidePanel;
            //node.onNodeZoom = onNodeZoom;
            node.doContextChange = {
              doContextChange: false,
              openInNewTab: false
            };
            let lineageNode: Node<TurboNodeData> & {
              selectedTableName?: string | null;
            } = {
              id: node.id,
              position: node.position,

              hidden: false,
              data: node,
              type: 'turbo',
              style: {
                width: 400,
                height: 70
              }
              //   width: 350,
              //   height: 100
              //selectedTableName: props.selectedTableName
            };
            if (node.parentId) {
              lineageNode.extent = node.extent;
              lineageNode.parentId = node.parentId;
            }
            //lineageNode.data.searchKey = props.searchKey;

            const iconType: any = node.assetType ? node.assetType.toUpperCase() : '';

            // lineageNode.data.isContextNode =
            //   removePrefix(node.id).toUpperCase() === props.searchKey.toUpperCase();
            lineageNode.data.isZoomed = false;
            lineageNode.data.isSidePanelOpened = false;
            // lineageNode.data.icon = iconType ? (
            //   getNodeIcon(iconType) ? (
            //     getNodeIcon(iconType)
            //   ) : (
            //     <TableWhiteSvg />
            //   )
            // ) : (
            //   <TableWhiteSvg />
            // );

            let splittedValues = lineageNode.data.id?.split('||');
            if (splittedValues?.length > 0) {
              lineageNode.data.title =
                lineageNode.data.type === 'BUSINESS_ASSET'
                  ? lineageNode.data.title
                  : splittedValues[splittedValues.length - 1];
            }

            if (splittedValues?.length >= 2) {
              let sublineFirstPart = splittedValues[0];
              if (
                lineageNode.data.type === 'BUSINESS_ASSET' &&
                (splittedValues[0] === 'BUSINESS_SAMS' || splittedValues[0] === 'BUSINESS_WALMART')
              ) {
                sublineFirstPart = splittedValues[0] === 'BUSINESS_SAMS' ? 'SAMS' : 'WALMART';
              }
              lineageNode.data.subline = `${sublineFirstPart}, ${splittedValues[1]}`;
            }
            return lineageNode;
          }
        });
      }
      return combineNodes;
    },
    [
      //   onAddIconClick,
      //   props.searchKey,
      //   onNodeContextChange,
      //   onOpenAssetSidePanel,
      //   onOpenProcessSidePanel,
      //   onNodeZoom
    ]
  );
  const InitialLineageNodes: Node<TurboNodeData>[] = useMemo(
    () => getLineageNodes(LineageData, onCollapsedGroupNode),
    [LineageData, getLineageNodes, onCollapsedGroupNode]
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(InitialLineageNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const [hiddenArr, setHiddenArr] = useState<any[]>([]);
  const nodesRef = useRef(nodes);
  const hiddenNodesRef = useRef<any[]>(hiddenArr);
  useEffect(() => {
    nodesRef.current = nodes;
  }, [nodes]);
  useEffect(() => {
    hiddenNodesRef.current = hiddenArr;
  }, [hiddenArr]);

  onCollapsedGroupNode = useCallback(
      (parentId: string, isCollapsed: boolean) => {
        const currentNodes = nodesRef.current;
        const currentHiddenArr = hiddenNodesRef.current || [];

        const childNodesArr: any = [];
        const effectiveChildNode: any = [];

        LineageData.map((nd: any) => {
          if (nd.parentId === parentId) {
            childNodesArr.push(nd);
            effectiveChildNode.push(nd.id);
          }
        });

        if (childNodesArr.length === 0) {
          return;
        }
        let hiddenNodes: any = [];
        let expandedNodes: any = [];
          
          if (isCollapsed) {
            hiddenNodes = currentNodes.filter((node) => {
              if (effectiveChildNode.includes(node.id)) {
                // Return a new node object with the updated hidden property
                return node;
              }
            });
            setHiddenArr((prevHiddenNodes) => {
              return [...prevHiddenNodes, ...hiddenNodes];
            });
          } else {
            expandedNodes = currentHiddenArr.filter(
                (node) => effectiveChildNode.includes(node.id)
              );
            const filteredHiddenArr = currentHiddenArr.filter(
              (node) => !effectiveChildNode.includes(node.id)
            );
            setHiddenArr(filteredHiddenArr);
          }
        
        
        setNodes((currentNodes) => {
    // hiddenNodes is your array from line 611
    let updatedNodes = currentNodes.map((node) => {
      if (node.id === parentId) {
        return {
          ...node,
          data: {
            ...node.data,
            isCollapsedGroupNode: isCollapsed
          }
        };
      }
      return node;
    });

  if (isCollapsed) {
    // Remove hidden nodes
    updatedNodes = updatedNodes.filter(
      (node) => !hiddenNodes.some((hidden: any) => hidden.id === node.id)
    );
  } else {
    // Add hidden nodes back (avoid duplicates)
    const ids = new Set(updatedNodes.map((node) => node.id));

    expandedNodes.forEach((expandedNode: any) => {
      if (!ids.has(expandedNode.id)) {
        updatedNodes.push(expandedNode);
      }
    });
  }

  return updatedNodes;
});
      shouldTriggerHitRef.current = true;
      if(isCollapsed) {
        childNodesArr.forEach((node: any) => {
          onCollapsedGroupNode(node.id, isCollapsed);
      });
      }
      
      
      const updatedEdges = hideNestedEdges(parentId, edges, isCollapsed);
      // setEdges((edges) =>
      //   edges.map((edge: any) => {
      //     if (childNodesArr.includes(edge.source) || childNodesArr.includes(edge.target)) {
      //       edge.hidden = isCollapsed;
      //     }
      //     return edge;
      //   })
      // );
      setEdges(updatedEdges);
    },
    [edges, LineageData]
  );

   const shouldTriggerHitRef = useRef(false);
   const updateNodesHandler = useCallback((newNodes: Node[]) => {
        setNodes(newNodes as any[]);
        fitView();
    }, [setNodes]);

    


   const hideNestedEdges = (parentId: string, edges: any, isCollapsed: boolean) => {
    let updatedEdges = [...edges];
    //let updatedNodes = [...nodes];

    // Find all child nodes of the current parent (group)
    const childNodes = nodes.filter((node) => node.data.parentId === parentId);

    childNodes.forEach((childNode) => {
      // Check if the child node itself is a group (for deeper nesting)
      // and recursively call for its children if it is
      if (childNode.data.isGroupNode) {
        // If it's an expandable group, recurse
        updatedEdges = hideNestedEdges(childNode.id, updatedEdges, isCollapsed);
      }

      // Find edges connected to this child node
      updatedEdges = updatedEdges.map((edge) => {
        if (edge.source === childNode.id || edge.target === childNode.id) {
          return { ...edge, hidden: isCollapsed }; // Set hidden property
        }
        return edge;
      });
    });

    return updatedEdges;
  };

  useEffect(() => {
    const lineageNodes: Node<TurboNodeData>[] = getLineageNodes(LineageData, onCollapsedGroupNode);
    

    setNodes(lineageNodes);

  }, [LineageData, setNodes, setEdges, getLineageNodes]);
  console.log("render--", nodes);
  return (
    <>
    <LayoutProvider initialAutoLayout={true} initialDirection='RIGHT'  updateNodes={updateNodesHandler}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        
        //edgeTypes={edgeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        //onConnect={onConnect}
        connectionLineType={ConnectionLineType.SmoothStep}
        //fitView
        className={styles.reactFlowRendererStyles}
      >
        <Background />
      </ReactFlow>
      </LayoutProvider>
    </>
  );
};

export default BasicFlowLayout;
