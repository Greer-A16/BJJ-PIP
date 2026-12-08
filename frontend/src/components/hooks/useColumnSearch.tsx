import { useRef, useState } from "react";
import { SearchOutlined } from "@ant-design/icons";
import { Button, Input, Space, type InputRef, type TableColumnType } from "antd";
import type { FilterDropdownProps } from "antd/es/table/interface";
import Highlighter from "react-highlight-words";
import type { FilterValue } from "antd/es/table/interface";

export function useColumnSearch<T extends object>() {
    const [searchText, setSearchText] = useState("");
    const [searchedColumn, setSearchedColumn] = useState("");

    const searchInput = useRef<InputRef>(null);

    const handleSearch = (
        selectedKeys: string[],
        confirm: FilterDropdownProps["confirm"],
        dataIndex: keyof T | string
    ) => {
        confirm();
        setSearchText(selectedKeys[0] ?? "");
        setSearchedColumn(String(dataIndex));
    };

    const handleReset = (clearFilters: () => void) => {
        clearFilters();
        setSearchText("");
        setSearchedColumn("");
    };

    const getColumnSearchProps = (
        dataIndex: keyof T | string,
        filteredValue: FilterValue | null = null
    ): TableColumnType<T> => ({
        filteredValue,
        filterDropdown: ({
            setSelectedKeys,
            selectedKeys,
            confirm,
            clearFilters,
            close
        }) => (
            <div
                style={{ padding: 8 }}
                onKeyDown={(e) => e.stopPropagation()}
            >
                <Input
                    ref={searchInput}
                    placeholder={`Search ${String(dataIndex).replaceAll("_", " ")}`}
                    value={selectedKeys[0]}
                    onChange={(e) =>
                        setSelectedKeys(e.target.value ? [e.target.value] : [])
                    }
                    onPressEnter={() =>
                        handleSearch(
                            selectedKeys as string[],
                            confirm,
                            dataIndex
                        )
                    }
                    style={{
                        marginBottom: 8,
                        display: "block"
                    }}
                />

                <Space>
                    <Button
                        type="primary"
                        icon={<SearchOutlined />}
                        size="small"
                        style={{ width: 90 }}
                        onClick={() =>
                            handleSearch(
                                selectedKeys as string[],
                                confirm,
                                dataIndex
                            )
                        }
                    >
                        Search
                    </Button>

                    <Button
                        size="small"
                        style={{ width: 90 }}
                        onClick={() => {
                            if (clearFilters) {
                                handleReset(clearFilters);
                                confirm();
                            }
                        }}
                    >
                        Reset
                    </Button>

                    <Button
                        type="link"
                        size="small"
                        onClick={() => {
                            confirm({ closeDropdown: false });
                            setSearchText(String(selectedKeys[0] ?? ""));
                            setSearchedColumn(String(dataIndex));
                        }}
                    >
                        Filter
                    </Button>

                    <Button
                        type="link"
                        size="small"
                        onClick={() => close()}
                    >
                        Close
                    </Button>
                </Space>
            </div>
        ),

        filterIcon: (filtered: boolean) => (
            <SearchOutlined
                style={{
                    color: filtered ? "#1677ff" : undefined
                }}
            />
        ),

        onFilter: (value, record) => {
            const fieldValue = record[dataIndex as keyof T];

            return String(fieldValue ?? "")
                .toLowerCase()
                .includes(String(value).toLowerCase());
        },

        filterDropdownProps: {
            onOpenChange(open) {
                if (open) {
                    setTimeout(() => searchInput.current?.select(), 100);
                }
            }
        },

        render: (text) =>
            searchedColumn === String(dataIndex) ? (
                <Highlighter
                    highlightStyle={{
                        backgroundColor: "#ffc069",
                        padding: 0
                    }}
                    searchWords={[searchText]}
                    autoEscape
                    textToHighlight={String(text ?? "")}
                />
            ) : (
                text
            )
    });

    return { getColumnSearchProps };
}
