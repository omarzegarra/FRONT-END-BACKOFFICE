'use client';

import React from "react";

interface InfoItemProps {
  label: string;
  value: React.ReactNode;
  icon: string;
}

const InfoItem: React.FC<InfoItemProps> = ({
  label,
  value,
  icon
}) => {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 bg-gray-100 rounded-lg flex items-center justify-center text-lg">
        {icon}
      </div>
      <div>
        <p className="text-gray-500">{label}</p>
        <div className="font-medium text-gray-800">{value}</div>
      </div>
    </div>
  );
};

export default InfoItem;