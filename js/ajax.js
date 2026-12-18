//-----------------------------------
function getXMLHTTPRequest() {
//-----------------------------------
	var req = false;
	try {
		/*Firefox*/
		req = new XMLHttpRequest();
	} catch (err) {
		try {
			/*pour certaines versions d' IE*/
			req = new ActiveXObject('Msxml2.XMLHTTP');
		} catch (err) {
			try {
				/*pour d'autres versions d' IE*/
				req = new ActiveXObject('Miscrosoft.XMLHTTP');
			} catch(err) {
				req = false;
			}
		}
	}
	
	return req;
}

//-----------------------------------
function theHTTPResponse() {
//-----------------------------------
var elem = 'nom_lame';
	if(gXHR1.readyState == 4) {
		if(gXHR1.status == 200) {
			var text = gXHR1.responseText;
			document.getElementById(elem).style.backgroundColor = "white";
			document.getElementById(elem).innerHTML = text;
		}
	} else {
		document.getElementById(elem).innerHTML = '<img src="images/ajax-loader.gif" />';
	}
}

//-----------------------------------
function submitForm(id) {
//-----------------------------------
	var param = document.getElementById(id).value;
	
	var thePage = 'lib/cfg/cfg-ajax.php';
	myRand = parseInt(Math.random()*999999999999999);
	var theURL = thePage +"?rand="+myRand;
	var theURL = theURL +"&param="+param;
	gXHR1.open("GET", theURL, true);
	gXHR1.onreadystatechange = theHTTPResponse;
	gXHR1.send(param);
}