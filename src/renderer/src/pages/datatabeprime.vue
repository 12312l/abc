<script setup>
import DataTable from 'primevue/datatable'
import Column from 'primevue/column';

const product= [
    {id: 1, name: 'Áo'},
    {id: 2, name: "Quần"}
]
</script>

<template>
    <DataTable :value="product">
        <Column field="id" header="ID"/>
        <Column field="name" header="Name"/>
    </DataTable>
</template>