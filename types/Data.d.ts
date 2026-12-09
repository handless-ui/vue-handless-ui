export interface VirtualListProps {
    items?: unknown[];
    /** 视口高度（px），默认 260 */
    height?: number;
    /** 每行固定高度（px），默认 36 */
    itemHeight?: number;
    /** 视口外额外渲染的行数，默认 3 */
    overscan?: number;
    ariaLabel?: string;
}

export interface InfiniteScrollProps {
    /** 与底部的触发距离，默认 80 */
    distance?: number;
    loading?: boolean;
    disabled?: boolean;
    height?: number;
    ariaLabel?: string;
    /** 滚动到距底部 distance 之内时触发 */
    onLoadmore?: () => void;
}
