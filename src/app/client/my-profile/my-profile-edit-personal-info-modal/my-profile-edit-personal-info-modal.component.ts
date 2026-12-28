import { AffiliateService } from '@app/core/service/affiliate-service/affiliate.service';
import { ChangeDetectorRef, Component, ViewChild, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { UserAffiliate } from '@app/core/models/user-affiliate-model/user.affiliate.model';

@Component({
    selector: 'app-my-profile-edit-personal-info-modal',
    templateUrl: './my-profile-edit-personal-info-modal.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: false
})
export class MyProfileEditPersonalInfoModalComponent implements OnInit {
  editPersonalInfoForm: FormGroup;
  submitted = false;
  @Input() personalInfo: any = [];
  @ViewChild('editPersonalInfoModal') editPersonalInfoModal: NgbModal;

  constructor(
    private modalService: NgbModal,
    private formBuilder: FormBuilder,
    private toastr: ToastrService,
    private affiliateService: AffiliateService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadValidations();
  }

  loadValidations() {
    this.editPersonalInfoForm = this.formBuilder.group({
      user_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', Validators.required],
      phone: ['', Validators.required],
      address: ['', Validators.required],
    });
  }

  openEditPersonalInfoModal(content, user: UserAffiliate) {
    this.modalService.open(content, {
      ariaLabelledBy: 'modal-basic-title',
      size: 'lg',
    });
    this.onSetValuesPersonalInfo(user);
    // Al modal lo abre el padre desde su plantilla: ese click ensucia la
    // vista del PADRE, no la de este componente.
    this.cdr.markForCheck();
  }

  get edit_personal_info_controls(): { [key: string]: AbstractControl } {
    return this.editPersonalInfoForm.controls;
  }

  showSuccess(message) {
    this.toastr.success(message, 'Success!');
  }

  closeModals() {
    this.modalService.dismissAll();
  }

  onSetValuesPersonalInfo(user: UserAffiliate) {
    this.editPersonalInfoForm.setValue({
      user_name: user.name,
      last_name: user.last_name,
      email: user.email,
      phone: user.phone,
      address: user.address,
    });
  }

  onSaveEditInfoValues() {
    this.submitted = true;
    if (this.editPersonalInfoForm.invalid) {
      return;
    }
    const { user_name, last_name, email, phone, address } =
      this.editPersonalInfoForm.value;
    const changes = { name: user_name, last_name, email, phone, address };

    // Only what the form edits: the service leaves every other field as it is.
    this.affiliateService.updateAffiliate({
      id: this.personalInfo.id,
      ...changes,
    } as UserAffiliate).subscribe(affiliate => {
      if (affiliate) {
        Object.assign(this.personalInfo, changes);
        this.showSuccess('The user was update successfully!');
        this.closeModals();
      }
    });
  }
}
