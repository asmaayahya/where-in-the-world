import React from "react";
import "./CardList.css";

interface CardListProps<T> {
  data: T[];
  renderCard: (item: T) => React.ReactNode;
}

export const CardList = <T,>({ data, renderCard }: CardListProps<T>) => {
  return (
    <div className="card-list">
      {data.map((item, index) => (
        <React.Fragment key={index}>{renderCard(item)}</React.Fragment>
      ))}
    </div>
  );
};
