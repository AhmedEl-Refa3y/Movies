import ReactPaginate from "react-paginate";

function PaginationExample({ getPage, pageCount }) {
  const handlePageClick = (data) => {
    console.log(data.selected + 1);
    getPage(data.selected + 1);
  };
  return (
    <ReactPaginate
      breakLabel="..."
      nextLabel="< التالي"
      onPageChange={handlePageClick}
      marginPagesDisplayed={2}
      pageRangeDisplayed={2}
      pageCount={pageCount}
      previousLabel="السابق >"
      containerClassName={
        "ReactPaginate pagination justify-content-center p-3 d-flex flex-row-reverse"
      }
      pageClassName={"page-item"}
      pageLinkClassName={"page-link"}
      previousClassName={"page-item"}
      nextClassName={"page-item"}
      previousLinkClassName={"page-link"}
      nextLinkClassName={"page-link"}
      breakClassName={"page-item"}
      breakLinkClassName={"page-link"}
      activeClassName={"active"}
    />
  );
}

export default PaginationExample;
