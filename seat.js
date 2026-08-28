<script>
	var p = 0.0;
	var counter = 0.0;

	function AddProduct(element, pr)
	{   window.alert("item has been sucessfully added to your cart!");
		counter++;
		var c = document.getElementById("itemno");
		c.innerHTML = counter;
		var t = document.getElementById("total");
		p += parseFloat(pr);
		t.innerHTML=" "+ p +" SAR";

	}
</script>