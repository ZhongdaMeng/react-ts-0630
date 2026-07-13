interface ListItem {
  id: number;
  name: string;
}
interface PropsType {
  listInfo: ListItem[];
}
export const ListComp = (props: PropsType) => {
  const { listInfo } = props;
  return (
    <div>
      {listInfo.map((item) =>
        item.id === 0 ? null : <div key={item.id}>{item.name}</div>,
      )}
    </div>
  );
};
