export const projectApi = {
    getAllProjectListAPI: ()=>{
        return `/api/projects/projectlist`;
    },
    getAllProjectDetailsListAPI: ()=>{
        return `/api/projects/list/details`;
    },
    getCustomColumnListAPI: ()=>{
        return `/api/projects/list/details/customviews`;
    },
    updateCustomColumnListAPI: ()=>{
        return `/api/projects/list/details/customviews`;
    },
    createNewProjectsAPI: ()=>{
        return `api/projects/request`
    },
}